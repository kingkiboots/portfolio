#!/usr/bin/env node
// 빌드 전 썸네일 준비 스크립트 (package.json의 prebuild·predev에서 실행).
//
// projects.ts를 읽어 정적 배포에서 외부 이미지에 의존하지 않도록 public에 내려받고,
// 결과를 src/features/project-card/data/thumbnail-manifest.json 에 적는다.
//
//   1) public/resources/img/projects/<slug>/card.(webp|png|jpg|jpeg) 가 있으면 manifest.card
//   2) projects.ts thumbnail이 외부 URL이면 → <slug>/thumbnail-remote.<ext> 로 저장 (manifest.thumbnail)
//   3) 카드 파일도 쓸 수 있는 thumbnail도 없고 접속 URL(getProjectUrl과 같은 규칙)이 있으면
//      microlink로 OG 이미지를 조회해 → <slug>/og.<ext> 로 저장 (manifest.og)
//
// 네트워크 실패·microlink 제한이 있어도 빌드를 깨지 않는다(항상 exit 0).
// 실패하면 이미 저장된 파일을 그대로 쓰고, 그것도 없으면 화면은 빈 카드로 둔다.
// 받은 파일과 manifest는 커밋한다. 이미 받은 항목은 다시 받지 않으므로 CI는 네트워크 없이 동작한다.
//
// 옵션: --offline (네트워크 없이 파일 확인만), --refresh (이미 받은 것도 다시 받기)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const IMAGE_DIR = "/resources/img/projects";
const PROJECTS_FILE = path.join(ROOT, "src/features/project-card/data/projects.ts");
const MANIFEST_FILE = path.join(
  ROOT,
  "src/features/project-card/data/thumbnail-manifest.json",
);

const MICROLINK_API = "https://api.microlink.io";
const CARD_EXTENSIONS = ["webp", "png", "jpg", "jpeg"];
const TIMEOUT_MS = 20_000;
const MAX_BYTES = 8 * 1024 * 1024;
const USER_AGENT = "Mozilla/5.0 (compatible; static-site-thumbnail-fetcher)";
const CONTENT_TYPE_EXTENSIONS = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
  "image/x-icon": "ico",
  "image/vnd.microsoft.icon": "ico",
};

const args = new Set(process.argv.slice(2));
const OFFLINE = args.has("--offline");
const REFRESH = args.has("--refresh");

const isExternal = (src) => /^https?:\/\//.test(src ?? "");
const publicFile = (publicPath) => path.join(PUBLIC_DIR, publicPath);
const exists = (publicPath) =>
  Boolean(publicPath) && fs.existsSync(publicFile(publicPath));

/** projects.ts(타입 import만 있는 데이터 파일)를 TypeScript로 변환해 불러온다 */
async function loadProjects() {
  const { default: ts } = await import("typescript");
  const source = fs.readFileSync(PROJECTS_FILE, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const moduleUrl = `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
  const { projects } = await import(moduleUrl);
  if (!Array.isArray(projects)) throw new Error("projects 배열을 찾지 못했습니다");
  return projects;
}

function readManifest() {
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_FILE, "utf8"));
  } catch {
    return {};
  }
}

/** features/project-card/model/get-project-url.ts 와 같은 규칙 */
function getProjectUrl(project) {
  const url = project.links?.website || project.links?.demo || null;
  if (!url || url === "#") return null;
  return url;
}

function findCardFile(slug) {
  return CARD_EXTENSIONS.map(
    (extension) => `${IMAGE_DIR}/${slug}/card.${extension}`,
  ).find(exists);
}

function extensionOf(contentType, url) {
  const type = (contentType ?? "").split(";")[0].trim().toLowerCase();
  if (CONTENT_TYPE_EXTENSIONS[type]) return CONTENT_TYPE_EXTENSIONS[type];
  if (type && !type.startsWith("image/") && type !== "application/octet-stream") {
    throw new Error(`이미지가 아닙니다 (${type})`);
  }
  const fromUrl = path.extname(new URL(url).pathname).slice(1).toLowerCase();
  const known = new Set(Object.values(CONTENT_TYPE_EXTENSIONS)).add("jpeg");
  if (known.has(fromUrl)) return fromUrl === "jpeg" ? "jpg" : fromUrl;
  throw new Error(`이미지 형식을 알 수 없습니다 (${type || "content-type 없음"})`);
}

/** 이미지를 받아 <slug>/<baseName>.<ext> 로 저장하고 public 경로를 돌려준다 */
async function downloadImage(url, slug, baseName) {
  const response = await fetch(url, {
    headers: { "user-agent": USER_AGENT, accept: "image/*,*/*;q=0.8" },
    redirect: "follow",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const extension = extensionOf(response.headers.get("content-type"), url);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length === 0) throw new Error("빈 응답");
  if (bytes.length > MAX_BYTES) throw new Error(`파일이 너무 큽니다 (${bytes.length} bytes)`);

  const directory = `${IMAGE_DIR}/${slug}`;
  fs.mkdirSync(publicFile(directory), { recursive: true });
  // 확장자가 바뀌었을 때 옛 파일이 남지 않게 한다
  for (const name of fs.readdirSync(publicFile(directory))) {
    if (path.parse(name).name === baseName) fs.rmSync(publicFile(`${directory}/${name}`));
  }
  const publicPath = `${directory}/${baseName}.${extension}`;
  fs.writeFileSync(publicFile(publicPath), bytes);
  return publicPath;
}

/** 접속 페이지의 OG 이미지 주소 (기존 useOgImage와 같은 조회: image → logo) */
async function lookupOgImage(pageUrl) {
  const response = await fetch(
    `${MICROLINK_API}?url=${encodeURIComponent(pageUrl)}&meta=true`,
    { signal: AbortSignal.timeout(TIMEOUT_MS) },
  );
  const body = await response.json().catch(() => null);
  if (!response.ok || body?.status !== "success") {
    throw new Error(
      `microlink ${response.status}${body?.code ? ` ${body.code}` : ""}`,
    );
  }
  const imageUrl = body.data?.image?.url || body.data?.logo?.url;
  if (!imageUrl) throw new Error("OG 이미지가 없습니다");
  return imageUrl;
}

/**
 * 원격 이미지 한 건을 준비한다. 이미 같은 출처로 받은 파일이 있으면 그대로 쓴다.
 * 실패하면 이전에 받은 파일(있을 때)을 유지한다.
 */
async function ensureRemote({ label, slug, source, previous, baseName, resolveUrl, report }) {
  const cached = previous?.source === source && exists(previous.file);
  if (cached && !REFRESH) {
    report.kept.push(label);
    return previous;
  }
  if (OFFLINE) {
    report.skipped.push(`${label} (--offline)`);
    return cached ? previous : undefined;
  }
  try {
    const imageUrl = await resolveUrl(source);
    const file = await downloadImage(imageUrl, slug, baseName);
    report.fetched.push(`${label} → ${file}`);
    return { source, file };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    report.failed.push(`${label}: ${reason}${cached ? " (기존 파일 유지)" : ""}`);
    return cached ? previous : undefined;
  }
}

async function main() {
  const projects = await loadProjects();
  const previous = readManifest();
  const manifest = {};
  const report = { fetched: [], kept: [], skipped: [], failed: [] };

  for (const project of projects) {
    const { slug } = project;
    const entry = {};

    const card = findCardFile(slug);
    if (card) entry.card = card;

    if (isExternal(project.thumbnail)) {
      const thumbnail = await ensureRemote({
        label: `${slug} thumbnail`,
        slug,
        source: project.thumbnail,
        previous: previous[slug]?.thumbnail,
        baseName: "thumbnail-remote",
        resolveUrl: async (url) => url,
        report,
      });
      if (thumbnail) entry.thumbnail = thumbnail;
    }

    const hasThumbnail =
      Boolean(entry.thumbnail) ||
      (Boolean(project.thumbnail) && !isExternal(project.thumbnail));
    const pageUrl = getProjectUrl(project);
    if (!card && !hasThumbnail && pageUrl) {
      const og = await ensureRemote({
        label: `${slug} og`,
        slug,
        source: pageUrl,
        previous: previous[slug]?.og,
        baseName: "og",
        resolveUrl: lookupOgImage,
        report,
      });
      if (og) entry.og = og;
    }

    if (Object.keys(entry).length > 0) manifest[slug] = entry;
  }

  const next = `${JSON.stringify(manifest, null, 2)}\n`;
  const current = fs.existsSync(MANIFEST_FILE)
    ? fs.readFileSync(MANIFEST_FILE, "utf8")
    : null;
  if (next !== current) fs.writeFileSync(MANIFEST_FILE, next);

  const print = (title, lines) => {
    if (lines.length === 0) return;
    console.log(`[thumbnails] ${title}`);
    for (const line of lines) console.log(`  - ${line}`);
  };
  print("새로 받음", report.fetched);
  print("기존 파일 사용", report.kept);
  print("건너뜀", report.skipped);
  print("실패 (빌드는 계속)", report.failed);
  if (Object.values(report).every((lines) => lines.length === 0)) {
    console.log("[thumbnails] 받을 원격 이미지가 없습니다");
  }
}

main().catch((error) => {
  // 어떤 경우에도 빌드를 깨지 않는다. manifest는 마지막으로 커밋된 내용 그대로 남는다
  console.warn(
    `[thumbnails] 건너뜀: ${error instanceof Error ? error.message : String(error)}`,
  );
});

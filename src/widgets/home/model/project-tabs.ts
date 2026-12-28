// 프로젝트 탭 바로가기(ATAD SOLUTIONS 방식)의 뷰 모델. 서버(빌드 시점)에서만 실행된다.
// 주요 프로젝트 5개(TAB_SLUGS)만 다루고, 단계 글은 상세 MDX의 기존 제목 아래에서
// 그대로 가져온다(문구를 새로 쓰지 않는다). MDX에 해당 제목이 없으면 projects.ts의 기존 필드로 채우고
// 단계 이름도 그 내용에 맞는 이름(개요, 주요 성과)을 쓴다.
import {
  getProjectThumbnail,
  projects,
  type Project,
} from "@/features/project-card";
import { getPostBySlug } from "@/shared/lib/mdx";
import {
  formatPeriod,
  getProjectDetailHref,
  splitMeta,
  UNKNOWN_PERIOD,
} from "./project-format";
import { getShowcaseProjects } from "./showcase-projects";

export interface ProjectTabStep {
  label: string;
  lines: string[];
}

export interface ProjectTab {
  slug: string;
  shortName: string;
  title: string;
  period: string;
  roleParts: string[];
  steps: ProjectTabStep[];
  image?: string;
  href: string;
  linkLabel: string;
  /** 쇼케이스(#projects)에서 이 프로젝트 article의 id. 쇼케이스에 없으면 없음 */
  showcaseId?: string;
}

/** 탭에 보여 줄 주요 프로젝트와 순서 */
const TAB_SLUGS: readonly string[] = [
  "lotte-hotel-renewal",
  "kbank-admin-portal",
  "admin-typescript-migration",
  "worth-it-auction",
  "glimpse-of-epiphany",
];

const PROBLEM = /^문제\s*상황$/;
const SOLUTION = /^해결\s*방안$|^해결\s*방법$/;
const RESULT = /^성과\s*및\s*(결과|기대\s*효과)$/;

interface Heading {
  level: number;
  text: string;
  line: number;
}

/** MDX 한 줄을 화면 글자로 바꾼다. 링크·강조·코드 표시만 벗기고 단어는 그대로 둔다 */
function plainText(line: string): string {
  return line
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    // <Route /> 같은 코드 표기는 이름만 남기고, 그 밖의 태그는 벗긴다
    .replace(/<([A-Z][\w.]*)[^>]*>/g, "$1")
    .replace(/<\/?[a-z][^>]*>/g, "")
    .replace(/\*\*|__|`/g, "")
    .replace(/^\s*(?:[-*+]\s+)?#{1,6}\s+/, "")
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "")
    .replace(/&nbsp;/g, " ")
    .trim();
}

/** 바로 뒤에 오는 코드 블록·이미지·다이어그램을 가리키기만 하는 문장인지 */
const POINTS_TO_EXAMPLE =
  /(예시입니다|예시이다|예시는 다음과 같습니다|다음과 같습니다|아래와 같습니다)[.!]?$|^아래는\s/;

function isMediaStart(line: string): boolean {
  return (
    /^\s*```/.test(line) ||
    /^\s*!\[/.test(line) ||
    /^\s*<(ArchitectureImage|ImageGroup|CommonImage|img)\b/.test(line)
  );
}

/** from 줄 다음의 첫 내용 줄이 코드 블록·이미지인지 (빈 줄은 건너뛴다) */
function nextContentIsMedia(lines: string[], from: number, end: number): boolean {
  for (let i = from + 1; i < end; i += 1) {
    if (lines[i].trim() === "") continue;
    return isMediaStart(lines[i]);
  }
  return false;
}

/**
 * 코드 블록·이미지 바로 앞의 줄에서, 그 예시를 가리키기만 하는 마지막 문장을 뺀다.
 * 같은 줄의 앞 문장은 남기고, 줄 전체가 그런 문장이면 빈 문자열을 돌려준다.
 */
function dropExamplePointer(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g) ?? [text];
  const last = sentences[sentences.length - 1]?.trim() ?? "";
  if (!POINTS_TO_EXAMPLE.test(last)) return text;
  return sentences.slice(0, -1).join("").trim();
}

function readHeadings(lines: string[]): Heading[] {
  const headings: Heading[] = [];
  let inCode = false;
  lines.forEach((line, index) => {
    if (/^\s*```/.test(line)) inCode = !inCode;
    if (inCode) return;
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (match) {
      headings.push({
        level: match[1].length,
        text: plainText(match[2]),
        line: index,
      });
    }
  });
  return headings;
}

/** 제목 바로 아래부터 다음 제목 전까지의 글 줄(목록 항목 포함, 최대 max줄) */
function sectionLines(
  lines: string[],
  headings: Heading[],
  heading: Heading,
  max = 4,
): string[] {
  // 하위 제목(####)은 이 단계에 속하므로, 같거나 더 높은 단계의 제목까지 읽는다
  const next = headings.find(
    (item) => item.line > heading.line && item.level <= heading.level,
  );
  const end = next ? next.line : lines.length;
  const out: string[] = [];
  let inCode = false;
  let inJsx = false;
  for (let i = heading.line + 1; i < end && out.length < max; i += 1) {
    const raw = lines[i];
    // 여러 줄 JSX 컴포넌트(<ArchitectureImage ... />)의 속성 줄은 글이 아니므로 건너뛴다
    if (inJsx) {
      if (/\/?>\s*$/.test(raw)) inJsx = false;
      continue;
    }
    if (/^\s*<[A-Z]/.test(raw) && !/\/?>\s*$/.test(raw)) {
      inJsx = true;
      continue;
    }
    if (/^\s*```/.test(raw)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    if (/^\s*(<|\||---|import |export )/.test(raw)) continue;
    let text = plainText(raw);
    if (text && nextContentIsMedia(lines, i, end)) text = dropExamplePointer(text);
    if (text) out.push(text);
  }
  return out;
}

function stepsFromMdx(slug: string): ProjectTabStep[] | null {
  const post = getPostBySlug(slug);
  if (!post) return null;
  const lines = post.content.split("\n");
  const headings = readHeadings(lines);
  const problem = headings.find((h) => PROBLEM.test(h.text));
  if (!problem) return null;
  const after = headings.filter((h) => h.line > problem.line);
  const solution = after.find((h) => SOLUTION.test(h.text));
  const result = after.find((h) => RESULT.test(h.text));
  if (!solution || !result) return null;

  const steps: ProjectTabStep[] = [
    { label: "문제", lines: sectionLines(lines, headings, problem) },
    { label: "해결", lines: sectionLines(lines, headings, solution) },
    { label: "결과", lines: sectionLines(lines, headings, result) },
  ];
  return steps.every((step) => step.lines.length > 0) ? steps : null;
}

/** 비교용: 문장 부호·공백을 빼고 글자만 남긴다 */
function normalizeForCompare(text: string): string {
  return text.replace(/[^\p{L}\p{N}]/gu, "");
}

function charBigrams(text: string): Map<string, number> {
  const counts = new Map<string, number>();
  for (let i = 0; i < text.length - 1; i += 1) {
    const gram = text.slice(i, i + 2);
    counts.set(gram, (counts.get(gram) ?? 0) + 1);
  }
  return counts;
}

/** 글자 2-gram Dice 계수. 1이면 같고, 0이면 겹치는 부분이 없다 */
function bigramDice(a: string, b: string): number {
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const left = charBigrams(a);
  const right = charBigrams(b);
  let shared = 0;
  let leftTotal = 0;
  let rightTotal = 0;
  for (const count of left.values()) leftTotal += count;
  for (const count of right.values()) rightTotal += count;
  for (const [gram, count] of left) {
    shared += Math.min(count, right.get(gram) ?? 0);
  }
  return (2 * shared) / (leftTotal + rightTotal);
}

/**
 * detail이 description과 같거나 대부분 겹치는지.
 * 한쪽이 다른 쪽을 포함하거나, 글자 2-gram Dice 계수가 0.63 이상이면 겹친다고 본다.
 */
function detailOverlapsDescription(description: string, detail: string): boolean {
  const a = normalizeForCompare(description);
  const b = normalizeForCompare(detail);
  if (!a || !b) return false;
  if (a === b || a.includes(b) || b.includes(a)) return true;
  return bigramDice(a, b) >= 0.63;
}

/**
 * detail이 description과 겹쳐도 "담당 업무" 단계를 그대로 두는 프로젝트.
 * glimpse-of-epiphany는 detail에만 있는 "Figma MCP로 기본 틀을 잡은 뒤 ... CSS는 직접 작업" 내용을 보여 주기 위해 남긴다.
 */
const KEEP_DETAIL_SLUGS: ReadonlySet<string> = new Set(["glimpse-of-epiphany"]);

function fallbackSteps(project: Project): ProjectTabStep[] {
  const steps: ProjectTabStep[] = [
    { label: "개요", lines: [project.description] },
  ];
  if (
    project.detail &&
    (KEEP_DETAIL_SLUGS.has(project.slug) ||
      !detailOverlapsDescription(project.description, project.detail))
  ) {
    steps.push({ label: "담당 업무", lines: [project.detail] });
  }
  if (project.highlights && project.highlights.length > 0) {
    steps.push({ label: "주요 성과", lines: project.highlights.slice(0, 3) });
  }
  return steps;
}

export function getProjectTabs(): ProjectTab[] {
  // 주요 프로젝트 5개를 정해진 순서로 보여 준다
  const showcaseSlugs = new Set(getShowcaseProjects().map((item) => item.slug));
  return TAB_SLUGS.map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project))
    .map((project) => {
      const shortName = project.shortName ?? project.title;
      return {
        slug: project.slug,
        shortName,
        title: project.title,
        period: project.period ? formatPeriod(project.period) : UNKNOWN_PERIOD,
        roleParts: project.role ? splitMeta(project.role) : [],
        steps: stepsFromMdx(project.slug) ?? fallbackSteps(project),
        image: getProjectThumbnail(project),
        href: getProjectDetailHref(project.slug),
        linkLabel: `${shortName} 사례 보기`,
        // 쇼케이스에 있는 프로젝트만 "쇼케이스에서 보기" 링크를 건다
        showcaseId: showcaseSlugs.has(project.slug)
          ? `project-${project.slug}`
          : undefined,
      };
    });
}

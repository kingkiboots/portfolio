import manifest from "../data/thumbnail-manifest.json";
import type { Project } from "../types/project.types";

interface RemoteImage {
  /** 받은 출처(외부 thumbnail URL 또는 접속 페이지 URL) */
  source: string;
  /** public 기준 저장 경로 */
  file: string;
}

interface ThumbnailManifestEntry {
  card?: string;
  thumbnail?: RemoteImage;
  og?: RemoteImage;
}

// scripts/fetch-og-thumbnails.mjs 가 빌드 전에 만든다 (받은 파일과 함께 커밋한다)
const entries = manifest as Record<string, ThumbnailManifestEntry>;

interface ThumbnailOptions {
  /** 쇼케이스 카드 전용 파일(card.webp 등)을 먼저 쓸지. 기본 true */
  card?: boolean;
}

/**
 * 프로젝트의 정지 썸네일(저장소 안의 로컬 경로만 돌려준다. 외부 URL은 런타임에 쓰지 않는다).
 *   1) public/resources/img/projects/<slug>/card.(webp|png|jpg|jpeg)
 *   2) projects.ts thumbnail (로컬 경로 그대로, 외부 URL은 빌드 전에 내려받은 파일)
 *   3) 접속 페이지의 OG 이미지 (빌드 전에 내려받은 파일)
 *   4) 없으면 undefined → 화면은 빈 카드
 */
export function getProjectThumbnail(
  project: Project,
  { card = true }: ThumbnailOptions = {},
): string | undefined {
  const entry = entries[project.slug];
  if (card && entry?.card) return entry.card;
  if (project.thumbnail?.startsWith("/")) return project.thumbnail;
  if (project.thumbnail && entry?.thumbnail?.source === project.thumbnail) {
    return entry.thumbnail.file;
  }
  return entry?.og?.file;
}

import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { rehypeImageDimensions } from "../lib/rehype-image-dimensions";
import { HashAnchorRealign } from "./HashAnchorRealign";
import remarkGfm from "remark-gfm";
import { getProjectThumbnail, type Project } from "@/features/project-card";
import { type MdxPost } from "@/shared/lib/mdx";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { CommonImage, ImageSlider, Tag, type SliderImage } from "@/shared/ui";
import { mdxComponents } from "@/shared/ui/mdx-components";

// rehype-pretty-code 이전에 실행:
// mermaid 코드 블록의 소스를 pre의 data-mermaid-source에 저장하고
// language-mermaid 클래스를 제거하여 pretty-code가 건드리지 않도록 함
// (caption/title은 rehype-pretty-code가 meta string에서 직접 처리)
function rehypePreprocessCode() {
  return (tree: { type: string; children?: unknown[] }) => {
    type HastNode = {
      type: string;
      tagName?: string;
      properties?: Record<string, unknown>;
      children?: HastNode[];
    };
    function walk(node: HastNode) {
      if (node.type === "element" && node.tagName === "pre") {
        const codeEl = (node.children ?? []).find(
          (c) => c.type === "element" && c.tagName === "code",
        );
        if (codeEl) {
          const classes = Array.isArray(codeEl.properties?.className)
            ? (codeEl.properties!.className as string[])
            : [];

          if (classes.includes("language-mermaid")) {
            const text = (codeEl.children ?? [])
              .filter((c) => c.type === "text")
              .map((c) => (c as { value?: string }).value ?? "")
              .join("");
            node.properties = node.properties ?? {};
            node.properties["data-mermaid-source"] = text;
            codeEl.properties!.className = classes.filter(
              (c) => c !== "language-mermaid",
            );
          }
        }
      }
      (node.children ?? []).forEach((c) => walk(c as HastNode));
    }
    walk(tree as HastNode);
  };
}

interface ProjectDetailPageProps {
  project: Project;
  post: MdxPost | null;
}

// thumbnail → gif → images 순서로 갤러리 구성 (중복 src 제거)
// thumbnail은 저장소 안의 파일만 쓴다(외부 URL·OG 이미지는 빌드 전에 내려받은 파일). 쇼케이스 전용 card 파일은 쓰지 않는다
function buildGallery(project: Project): SliderImage[] {
  const thumbnail = getProjectThumbnail(project, { card: false });
  const candidates: SliderImage[] = [
    ...(thumbnail ? [{ src: thumbnail, alt: project.title }] : []),
    ...(project.gif ? [{ src: project.gif, alt: `${project.title} 데모` }] : []),
    ...(project.images ?? []).map((src, i) => ({
      src,
      alt: `${project.title} 스크린샷 ${i + 1}`,
    })),
  ];

  const seen = new Set<string>();
  return candidates.filter((image) => {
    if (seen.has(image.src)) return false;
    seen.add(image.src);
    return true;
  });
}

export default function ProjectDetailPage({
  project,
  post,
}: ProjectDetailPageProps) {
  const gallery = buildGallery(project);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      // 하단 여백: 기본 4rem + 고정 하단 내비바(h-14 = 3.5rem) + 홈 인디케이터 영역.
      // 문서 끝에서 내비바가 떠도 마지막 본문을 가리지 않는다
      className="min-h-screen pt-28 pb-[calc(7.5rem+env(safe-area-inset-bottom))] focus:outline-none"
    >
      <article className="container mx-auto px-6">
        {/* Hero: 2장 이상이면 슬라이더, 1장이면 단일 이미지 */}
        {gallery.length > 1 ? (
          <ImageSlider images={gallery} className="mb-10" />
        ) : (
          gallery.length === 1 && (
            <div className="bg-surface mb-10 flex justify-center overflow-hidden rounded-xl p-2 shadow-lg">
              <CommonImage
                src={gallery[0].src}
                alt={gallery[0].alt}
                loading="eager"
                className="max-h-[clamp(16rem,55vh,32rem)] w-auto max-w-full rounded-lg object-contain dark:brightness-[0.90] dark:contrast-[1.03]"
              />
            </div>
          )
        )}

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-foreground text-3xl font-bold text-balance break-keep sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <div className="text-subtle mt-4 flex flex-wrap items-center gap-4 text-sm">
            {project.period && (
              <span className="inline-flex items-center gap-1.5">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                {project.period}
              </span>
            )}
            {project.role && (
              <span className="inline-flex items-center gap-1.5">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                {project.role}
              </span>
            )}
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            {post ? (
              <div className="mdx-content text-foreground">
                <MDXRemote
                  source={post.content}
                  components={mdxComponents}
                  options={{
                    mdxOptions: {
                      remarkPlugins: [remarkGfm],
                      rehypePlugins: [
                        rehypePreprocessCode,
                        [
                          rehypePrettyCode,
                          {
                            // dual theme: CSS 변수로 light/dark 색상 주입
                            // globals.css의 @media prefers-color-scheme으로 전환
                            theme: {
                              dark: "github-dark",
                              light: "github-light",
                            },
                            // shiki가 주입하는 background-color 제거 (Tailwind bg 클래스로 제어)
                            transformers: [
                              {
                                pre(node: {
                                  properties: Record<string, unknown>;
                                }) {
                                  delete node.properties.style;
                                },
                              },
                            ],
                          },
                        ],
                        rehypeSlug,
                        rehypeImageDimensions,
                      ],
                    },
                  }}
                />
              </div>
            ) : (
              <section>
                <h2 className="text-foreground mb-4 text-xl font-semibold">
                  Overview
                </h2>
                <p className="text-subtle text-base leading-relaxed">
                  {project.detail ?? project.description}
                </p>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="order-first lg:order-last lg:col-span-1">
            <div className="sticky top-28 space-y-8">
              {/* Tech stack (확인 전인 프로젝트는 게시 보류) */}
              {project.tags.length > 0 && (
                <div className="border-border bg-surface rounded-lg border p-6">
                  <h3 className="text-tertiary mb-4 text-sm font-semibold tracking-wider uppercase">
                    Tech Stack
                  </h3>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <Tag variant="primary" size="sm">
                          {tag}
                        </Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Links */}
              {(project.links?.website ||
                project.links?.github ||
                project.links?.demo) && (
                <div className="border-border bg-surface rounded-lg border p-6">
                  <h3 className="text-tertiary mb-4 text-sm font-semibold tracking-wider uppercase">
                    Links
                  </h3>
                  <div className="flex flex-col gap-3">
                    {project.links.website && (
                      <a
                        href={project.links.website}
                        target="_blank"
                        {...analyticsAttrs("project_link_click", {
                          slug: project.slug,
                          kind: "website",
                        })}
                        rel="noopener noreferrer"
                        className="text-primary duration-fast hover:text-primary-dark inline-flex items-center gap-2 text-sm font-medium transition-colors"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                        웹사이트 방문
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        {...analyticsAttrs("project_link_click", {
                          slug: project.slug,
                          kind: "demo",
                        })}
                        rel="noopener noreferrer"
                        className="text-primary duration-fast hover:text-primary-dark inline-flex items-center gap-2 text-sm font-medium transition-colors"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        </svg>
                        데모 보기
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        {...analyticsAttrs("project_link_click", {
                          slug: project.slug,
                          kind: "github",
                        })}
                        rel="noopener noreferrer"
                        className="text-primary duration-fast hover:text-primary-dark inline-flex items-center gap-2 text-sm font-medium transition-colors"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub 저장소
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
      <HashAnchorRealign />
    </main>
  );
}

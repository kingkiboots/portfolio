import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import React from "react";
import Link from "next/link";
import { CommonImage } from "@/shared/ui";

type MDXComponents = NonNullable<MDXRemoteProps["components"]>;

import { HighlightBox } from "./HighlightBox";
import { ArchitectureImage } from "./ArchitectureImage";
import { ImageGroup } from "./ImageGroup";
import { ResultCard } from "./ResultCard";
import { MermaidDiagram } from "./MermaidDiagram";
import { Caption } from "./Caption";

export { HighlightBox, ArchitectureImage, ImageGroup, ResultCard, Caption };

export const mdxComponents: MDXComponents = {
  // Custom components
  HighlightBox,
  ArchitectureImage,
  ImageGroup,
  ResultCard,

  // img override: basePath prefix + error fallback
  img: ({ src, alt, ...props }) => (
    <CommonImage
      src={src || ""}
      alt={alt || ""}
      className="my-6 w-full rounded-lg"
      {...props}
    />
  ),

  // HTML tag overrides for consistent typography
  h2: ({ children, ...props }) => (
    <h2
      className="border-border text-foreground mt-12 mb-4 scroll-mt-24 border-b pb-2 text-2xl font-bold"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3 className="text-foreground mt-8 mb-3 scroll-mt-24 text-xl font-semibold" {...props}>
      {children}
    </h3>
  ),
  h4: ({ children, ...props }) => (
    <h4 className="text-foreground mt-6 mb-2 scroll-mt-24 text-lg font-semibold" {...props}>
      {children}
    </h4>
  ),
  p: ({ children, ...props }) => (
    <p className="text-foreground my-4 leading-relaxed" {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }) => (
    <ul className="text-foreground my-4 list-disc space-y-2 pl-6" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol className="text-foreground my-4 list-decimal space-y-2 pl-6" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="leading-relaxed" {...props}>
      {children}
    </li>
  ),
  a: ({ children, href, ...props }) =>
    // 사이트 내부 경로는 next/link로 렌더해 GitHub Pages basePath를 붙인다
    href?.startsWith("/") ? (
      <Link
        href={href}
        className="text-primary decoration-primary/30 duration-fast hover:decoration-primary font-medium underline underline-offset-2 transition-colors"
      >
        {children}
      </Link>
    ) : (
    <a
      href={href}
      className="text-primary decoration-primary/30 duration-fast hover:decoration-primary font-medium underline underline-offset-2 transition-colors"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
    ),
  strong: ({ children, ...props }) => (
    <strong className="text-foreground font-semibold" {...props}>
      {children}
    </strong>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="border-primary/30 text-subtle dark:border-primary/50 my-6 border-l-4 pl-4 italic"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: (props) => <hr className="border-border my-8" {...props} />,
  figcaption: ({ children, ...props }) => {
    // rehype-pretty-code title (파일탭): 기존 CSS로 처리
    if ("data-rehype-pretty-code-title" in props) {
      return <figcaption {...props}>{children}</figcaption>;
    }
    // caption 또는 일반 figcaption: Caption 컴포넌트로 통일
    return <Caption>{children}</Caption>;
  },
  code: ({ children, ...props }) => {
    const isInline = typeof children === "string";
    if (isInline) {
      return (
        <code
          className="bg-foreground/5 text-foreground dark:bg-foreground/10 rounded px-1.5 py-0.5 font-mono text-sm"
          {...props}
        >
          {children}
        </code>
      );
    }
    return <code {...props}>{children}</code>;
  },
  pre: (allProps) => {
    const mermaidSource = (allProps as Record<string, unknown>)[
      "data-mermaid-source"
    ];
    const {
      "data-mermaid-source": _ms,
      children,
      ...props
    } = allProps as typeof allProps & { "data-mermaid-source"?: string };

    // Mermaid 다이어그램 (rehypePreprocessCode에서 추출된 소스)
    if (typeof mermaidSource === "string" && mermaidSource.trim()) {
      return <MermaidDiagram chart={mermaidSource} />;
    }

    // caption/title은 rehype-pretty-code가 figcaption으로 추가,
    // 스타일은 globals.css의 [data-rehype-pretty-code-caption/title]으로 처리
    return (
      <pre
        className="border-border bg-surface-elevated overflow-x-auto rounded-lg border text-sm"
        {...props}
      >
        {children}
      </pre>
    );
  },
};

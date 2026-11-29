import type { Metadata } from "next";
import Link from "next/link";

// 기본 Next.js 404는 자체 <title>을 추가해 루트 metadata의 title과 중복된다.
// 커스텀 not-found에서 title을 하나만 지정한다.
export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다 | 김기현 포트폴리오",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center px-6 focus:outline-none"
    >
      <div className="text-center">
        <p className="text-primary text-sm font-semibold tracking-wider">404</p>
        <h1 className="text-foreground mt-2 text-3xl font-bold sm:text-4xl">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-subtle mt-4 text-base">
          주소가 바뀌었거나 삭제된 페이지입니다.
        </p>
        <Link
          href="/"
          className="bg-primary hover:bg-primary-dark duration-fast focus-visible:ring-primary focus-visible:ring-offset-background mt-8 inline-flex h-12 items-center justify-center rounded-md px-6 text-sm font-medium text-white shadow-md transition-all focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          홈으로 가기
        </Link>
      </div>
    </main>
  );
}

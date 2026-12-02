import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SkipLink } from "@/shared/ui";
import { AnalyticsProvider } from "@/shared/lib/analytics/AnalyticsProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const pretendard = localFont({
  src: [
    {
      path: "../public/resources/fonts/Pretendard-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/resources/fonts/Pretendard-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/resources/fonts/Pretendard-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/resources/fonts/Pretendard-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-pretendard",
  display: "swap", // 폰트 로딩 최적화
});

// 강조용 디스플레이 폰트 (둘 다 SIL OFL 1.1, 저장소에 파일과 라이선스를 함께 둔다. docs/design/display-fonts.md)
// 숫자·라틴: 정량 수치에 쓴다
const bricolage = localFont({
  src: "../public/resources/fonts/display/BricolageGrotesque-Variable.woff",
  weight: "200 800",
  style: "normal",
  variable: "--font-bricolage",
  display: "swap",
});

// 한글: 프로젝트 이름에 쓴다 (굵기는 하나뿐이다)
const blackHanSans = localFont({
  src: "../public/resources/fonts/display/BlackHanSans-Regular.woff",
  weight: "400",
  style: "normal",
  variable: "--font-black-han",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "김기현 - Web Frontend Developer",
  description: "프론트엔드 개발자 김기현의 포트폴리오입니다. 롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 공통 컴포넌트와 개발 환경을 맡았습니다.",
  // 사이트 소유 인증: 모든 페이지 head에 <meta name="pofol-verify" …>로 출력된다
  other: { "pofol-verify": "pofol-verify-312047db2071e05f" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className="bg-background scheme-light dark:bg-gray-950 dark:scheme-dark"
    >
      <body
        className={`${inter.variable} ${pretendard.variable} ${bricolage.variable} ${blackHanSans.variable} antialiased`}
      >
        <SkipLink />
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}

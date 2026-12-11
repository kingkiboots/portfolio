import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { BootShell } from "@/shared/ui/BootShell";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 메인은 OS 다크 모드와 무관하게 밝은 팔레트로 고정한다(globals.css의 .theme-main, html:has(.theme-main)).
    // 라이트·다크 구분은 상세 페이지(.theme-main 바깥)에만 있다
    // BootShell: 첫 화면은 멈춘 히어로 + 로딩 오버레이, 무거운 JS를 다 불러오면 걷힌다
    <BootShell className="theme-main bg-background text-foreground">
      <Header />
      {children}
      <Footer />
    </BootShell>
  );
}

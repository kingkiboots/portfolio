import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { BootShell } from "@/shared/ui/BootShell";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 메인 팔레트(globals.css의 .theme-main): 라이트에서는 밝은 톤, OS 다크 모드에서는 상세 페이지와 같은 슬레이트 다크 팔레트를 따른다
    // BootShell: 첫 화면은 멈춘 히어로 + 로딩 오버레이, 무거운 JS를 다 불러오면 걷힌다
    <BootShell className="theme-main bg-background text-foreground">
      <Header />
      {children}
      <Footer />
    </BootShell>
  );
}

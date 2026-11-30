import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 메인은 먹색(ink) 테마로 고정한다. 토큰 재정의는 globals.css의 .theme-ink
    <div className="theme-ink bg-background text-foreground">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

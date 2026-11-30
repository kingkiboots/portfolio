import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 메인은 OS 다크 모드와 무관하게 밝은 팔레트로 고정한다(globals.css의 .theme-main)
    <div className="theme-main bg-background text-foreground">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

import { ScrollProgress, CustomCursor } from "./components/ScrollComponents";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
// import { FAQSection } from "./components/FAQSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { FloatingActionButton } from "./components/ScrollComponents";
import { useThemeStore } from "./store/themeStore";
import { useEffect } from "react";
import { Experience } from "./components/Experience";
import { FAQSection } from "./components/ui/FAQSection";
import PosterSection from "./components/PosterSection";

function App() {
  const { isDark } = useThemeStore();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <>
      <CustomCursor />
      <main className={`min-h-screen overflow-x-hidden relative transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-white' : 'bg-white text-black'
        }`}>
        <ScrollProgress />
        <div className="relative z-10">
          <Header />
          <HeroSection />
          <FeaturesSection />
          <Experience />
          <FAQSection />
          <CTASection />
          <Footer />
        </div>
        <FloatingActionButton />
      </main>
    </>
  );
}

export default App;

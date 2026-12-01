import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ScrollProgress, CustomCursor, FloatingActionButton } from "./components/ScrollComponents";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { useThemeStore } from "./store/themeStore";
import { usePageMeta } from "./hooks/usePageMeta";
import { PageTransition } from "./components/layout/PageTransition";
import { PageHero } from "./components/layout/PageHero";
import { Home } from "./components/pages/Home";
import Project from "./components/pages/Project";
import ExperiencePage from "./components/pages/ExperiencePage";
import SkillsPage from "./components/pages/SkillsPage";
import AnalyticsPage from "./components/pages/AnalyticsPage";
import ContactPage from "./components/pages/ContactPage";
import PlayPage from "./components/pages/PlayPage";

/** Scroll to the top on route change (or to a #hash target when one is given). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash]);
  return null;
}

function HomeRoute() {
  usePageMeta(
    null,
    "Sijan Kasalawat is a Full-Stack Developer and Data Analyst based in Nepal, building web applications with React, Next.js and Node.js and analysing data with Tableau, Power BI, SQL and Python."
  );
  return <Home />;
}

function NotFound() {
  usePageMeta("Page not found", "The page you were looking for does not exist.");
  return (
    <PageHero eyebrow="404" title="This page doesn't exist." description="The link may be broken or the page may have moved.">
      <Link to="/" className="inline-block mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
        Back to home
      </Link>
    </PageHero>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomeRoute /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><Project /></PageTransition>} />
        <Route path="/experience" element={<PageTransition><ExperiencePage /></PageTransition>} />
        <Route path="/skills" element={<PageTransition><SkillsPage /></PageTransition>} />
        <Route path="/analytics" element={<PageTransition><AnalyticsPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/play" element={<PageTransition><PlayPage /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const { isDark } = useThemeStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <>
      <CustomCursor />
      <main
        className={`min-h-screen overflow-x-clip relative transition-colors duration-300 ${
          isDark ? "bg-zinc-950 text-white" : "bg-white text-black"
        }`}
      >
        <ScrollProgress />
        <Router>
          <ScrollToTop />
          <Header />
          <div className="relative z-10">
            <AnimatedRoutes />
          </div>
          <Footer />
          <FloatingActionButton />
        </Router>
      </main>
    </>
  );
}

export default App;

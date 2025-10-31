import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ScrollProgress, CustomCursor, FloatingActionButton } from "./components/ScrollComponents";
import { Header } from "./components/Header";
import { useThemeStore } from "./store/themeStore";
import { useEffect } from "react";
import { Home } from "./components/pages/Home";

import { Footer } from "./components/Footer";
import Project from "./components/pages/Project";

function App() {
  const { isDark } = useThemeStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <>
      <CustomCursor />
      <main
        className={`min-h-screen overflow-x-hidden relative transition-colors duration-300 ${
          isDark ? "bg-zinc-950 text-white" : "bg-white text-black"
        }`}
      >
        <ScrollProgress />
        <Router>
          <Header />
          <div className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Project/>} />
            </Routes>
          </div>
          <Footer/>
          <FloatingActionButton />
        </Router>
      </main>
    </>
  );
}

export default App;

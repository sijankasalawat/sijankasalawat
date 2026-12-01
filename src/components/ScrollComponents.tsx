import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

// Scroll Progress Bar
export const ScrollProgress: React.FC = () => {
  const { isDark } = useThemeStore();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 h-1 origin-left z-50 ${
        isDark 
          ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600'
          : 'bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900'
      }`}
      style={{ scaleX }}
    />
  );
};

// Floating Action Button (Back to Top)
export const FloatingActionButton: React.FC = () => {
  const { isDark } = useThemeStore();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          className={`fixed bottom-5 right-5 sm:bottom-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-200 cursor-pointer flex items-center justify-center z-40 ${
            isDark 
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-zinc-900 hover:bg-zinc-800'
          }`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ y: -3 }}
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
      )}
    </>
  );
};

// Custom Glowing Cursor
export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [trailPositions, setTrailPositions] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [hasMouse, setHasMouse] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = () => setHasMouse(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!hasMouse) return;
    let animationFrame: number;
    let lastTime = Date.now();
    const trailLength = 8;

    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now();
      
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check if hovering over clickable elements
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.classList.contains('cursor-pointer') ||
        target.closest('a, button, [role="button"]');
      
      setIsPointer(!!isClickable);

      // Add trail position with throttling
      if (currentTime - lastTime > 30) {
        setTrailPositions(prev => {
          const newTrail = [{ x: e.clientX, y: e.clientY, id: currentTime }, ...prev];
          return newTrail.slice(0, trailLength);
        });
        lastTime = currentTime;
      }
    };

    const handleMouseLeave = () => {
      setTrailPositions([]);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [hasMouse]);

  // Touch devices have no mouse, so skip the custom cursor entirely
  if (!hasMouse) return null;

  return (
    <>
      {/* Main cursor glow */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-screen"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isPointer ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div className="relative w-10 h-10">
          {/* Outer glow */}
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-60 animate-pulse" />
          {/* Middle glow */}
          <div className="absolute inset-2 bg-blue-400 rounded-full blur-lg opacity-80" />
          {/* Inner core */}
          <div className="absolute inset-3 bg-blue-300 rounded-full opacity-90" />
        </div>
      </motion.div>

      {/* Trail effect */}
      {trailPositions.map((pos, index) => (
        <motion.div
          key={pos.id}
          className="fixed pointer-events-none z-[9998] mix-blend-screen"
          initial={{
            x: pos.x - 8,
            y: pos.y - 8,
            opacity: 0.6,
            scale: 1,
          }}
          animate={{
            opacity: 0,
            scale: 0.5,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >
          <div 
            className="w-4 h-4 bg-blue-500 rounded-full blur-sm"
            style={{ opacity: 1 - (index / trailPositions.length) }}
          />
        </motion.div>
      ))}
    </>
  );
};

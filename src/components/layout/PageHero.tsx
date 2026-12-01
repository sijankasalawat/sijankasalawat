import React from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

/** Shared page header used by every inner page — matches the homepage's typography and gradient. */
export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, description, children }) => {
  const { isDark } = useThemeStore();

  return (
    <section
      className={`relative overflow-hidden px-4 sm:px-6 pt-32 pb-16 md:pt-44 md:pb-24 ${isDark
        ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950/30'
        : 'bg-gradient-to-br from-blue-50/30 via-slate-50/20 to-blue-100/30'
        }`}
    >
      <div className="container mx-auto relative z-10">
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" aria-hidden />
          <span className={`text-sm sm:text-base font-medium tracking-[0.2em] uppercase ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {eyebrow}
          </span>
        </motion.div>
        <motion.h1
          className={`mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-brawler font-medium leading-tight max-w-4xl ${isDark ? 'text-white' : 'text-zinc-900'}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            className={`mt-6 text-lg md:text-xl max-w-2xl leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {description}
          </motion.p>
        )}
        {children}
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-10 right-0 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-400/30 via-blue-500/30 to-blue-600/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
    </section>
  );
};

/** Section heading used inside inner pages. */
export const SectionTitle: React.FC<{ title: string; description?: string; center?: boolean }> = ({ title, description, center }) => {
  const { isDark } = useThemeStore();
  return (
    <div className={`mb-10 md:mb-14 ${center ? 'text-center' : ''}`}>
      <h2 className={`text-3xl md:text-5xl font-brawler font-medium ${isDark ? 'text-white' : 'text-zinc-900'}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-base md:text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
};

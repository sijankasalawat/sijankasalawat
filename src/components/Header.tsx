import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Linkedin, Facebook, Instagram, Github, Twitter } from "lucide-react";

import { useThemeStore } from '../store/themeStore';
import { navLinks } from '../data/profile';
import logoLight from "../assets/logo/sk1.png";
import logoDark from "../assets/logo/sk_1.png";

const socials = [
  { label: 'LinkedIn', href: "https://www.linkedin.com/in/sijan-kasalawat-617817221/", icon: <Linkedin size={20} /> },
  { label: 'Facebook', href: "https://www.facebook.com/sijan.kasalawat.56", icon: <Facebook size={20} /> },
  { label: 'Instagram', href: "https://www.instagram.com/czan_k/", icon: <Instagram size={20} /> },
  { label: 'GitHub', href: "https://github.com/sijankasalawat", icon: <Github size={20} /> },
  { label: 'X (Twitter)', href: "https://x.com/kasalawat_sijan", icon: <Twitter size={20} /> },
];

export const Header: React.FC = () => {
  const { isDark, toggleTheme } = useThemeStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();

  useEffect(() => {
    const unsubscribe = scrollY.on('change', latest => setScrolled(latest > 50));
    return () => unsubscribe();
  }, [scrollY]);

  // Close the mobile menu whenever the route changes
  useEffect(() => setIsMenuOpen(false), [pathname]);

  const linkClass = (isActive: boolean) =>
    `relative px-3 xl:px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
      ? isDark ? 'text-white bg-zinc-800/60' : 'text-zinc-900 bg-white/70 shadow-sm'
      : isDark ? 'text-zinc-400 hover:text-white hover:bg-zinc-800/50' : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/50'
    }`;

  const themeButton = (
    <motion.button
      onClick={toggleTheme}
      className={`p-2 rounded-lg ${isDark ? 'bg-zinc-800/50 hover:bg-zinc-700/50' : 'bg-white/50 hover:bg-white/70'} backdrop-blur-sm active:scale-95 transition-all duration-200`}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      whileHover={{ scale: 1.05 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDark ? 'sun' : 'moon'}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-zinc-700" />}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || isMenuOpen
        ? isDark
          ? 'py-3 bg-zinc-900/80 backdrop-blur-xl shadow-lg border-b border-zinc-700/50'
          : 'py-3 bg-white/80 backdrop-blur-xl shadow-lg border-b border-zinc-200/50'
        : 'bg-transparent py-5 md:py-8'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between gap-4" aria-label="Main">
        {/* Logo */}
        <Link to="/" aria-label="Sijan Kasalawat — home" className="shrink-0 hover:scale-105 transition-transform duration-200">
          <img src={isDark ? logoDark : logoLight} alt="SK logo" className="w-12 h-12 md:w-[60px] md:h-[60px] object-contain" />
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => linkClass(isActive)}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-blue-600"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop socials + theme */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
          {socials.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={`${isDark ? 'text-white hover:text-blue-400' : 'text-zinc-900 hover:text-blue-600'} transition-colors ${i > 2 ? 'hidden xl:block' : ''}`}
              whileHover={{ scale: 1.2, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {item.icon}
            </motion.a>
          ))}
          {themeButton}
        </div>

        {/* Mobile: theme + menu button */}
        <div className="flex lg:hidden items-center gap-2">
          {themeButton}
          <motion.button
            className={`p-2 rounded-xl ${isDark ? 'hover:bg-zinc-800/50' : 'hover:bg-white/50'} backdrop-blur-sm active:scale-95 transition-all duration-200`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen
              ? <X className={`w-6 h-6 ${isDark ? 'text-white' : 'text-zinc-900'}`} />
              : <Menu className={`w-6 h-6 ${isDark ? 'text-white' : 'text-zinc-900'}`} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            className={`lg:hidden absolute top-full left-0 right-0 overflow-hidden ${isDark ? 'bg-zinc-900/95 border-b border-zinc-700/50' : 'bg-white/95 border-b border-zinc-200/50'} backdrop-blur-xl shadow-2xl`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ul className="container mx-auto px-6 py-4 space-y-1">
              {navLinks.map((item, index) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3 px-4 rounded-lg font-medium transition-colors ${isActive
                        ? 'bg-blue-600 text-white'
                        : isDark ? 'text-zinc-300 hover:bg-zinc-800/70' : 'text-zinc-700 hover:bg-zinc-100'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
              <li className="flex items-center justify-center gap-6 pt-4 pb-2">
                {socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className={isDark ? 'text-zinc-300 hover:text-blue-400' : 'text-zinc-700 hover:text-blue-600'}
                  >
                    {item.icon}
                  </a>
                ))}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

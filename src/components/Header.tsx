import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Sparkles, Moon, Sun } from 'lucide-react';
import { Linkedin, Facebook, Instagram, Github, Twitter } from "lucide-react";

import { useThemeStore } from '../store/themeStore';
import logo1 from "../assets/logo/sk1.png";
import logo2 from "../assets/logo/sk_1.png";


export const Header: React.FC = () => {
  const logoText = 'Sijan Kasalawat';
  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];
  const ctaText = 'Hire Me';
  const ctaHref = '#contact';
  const socials = [
    { href: "https://www.linkedin.com/in/sijan-kasalawat-617817221/", icon: <Linkedin size={22} /> },
    { href: "https://www.facebook.com/sijan.kasalawat.56", icon: <Facebook size={22} /> },
    { href: "https://www.instagram.com/czan_k/", icon: <Instagram size={22} /> },
    { href: "https://github.com/sijankasalawat", icon: <Github size={22} /> },
    { href: "https://x.com/kasalawat_sijan", icon: <Twitter size={22} /> },
  ];
  const { isDark, toggleTheme } = useThemeStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Define icons for dark/light mode
  const darkIcons = [logo2];
  const lightIcons = [logo1]; // You can change if you have different light mode icons

  // Pick a random icon based on mode
  const randomIcon = useMemo(() => {
    const icons = isDark ? darkIcons : lightIcons;
    const index = Math.floor(Math.random() * icons.length);
    return icons[index];
  }, [isDark]);

  useEffect(() => {
    const unsubscribe = scrollY.onChange(latest => {
      setScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 py-4    ${scrolled
          ? isDark
            ? 'bg-zinc-900/80 backdrop-blur-xl shadow-lg border-b border-zinc-700/50'
            : 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-zinc-200/50'
          : 'bg-transparent py-10 '
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <nav className="container mx-auto px-6 grid lg:grid-cols-3 grid-cols-2 items-center">
       

        {/* Desktop Navigation with glassmorphism */}
        <div className="hidden md:flex items-center space-x-2">
          {navigation.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className={`px-4 py-2 ${isDark ? 'text-zinc-300 hover:text-white hover:bg-zinc-800/50' : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/50'} rounded-lg backdrop-blur-sm transform hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer font-medium`}
              whileHover={{
                boxShadow: isDark ? '0 4px 12px rgba(255,255,255,0.1)' : '0 4px 12px rgba(0,0,0,0.1)',
              }}
            >
              {item.name}
            </motion.a>
          ))}

          {/* Theme Toggle Button */}
          <motion.button
            onClick={toggleTheme}
            className={`ml-2 p-2 rounded-lg ${isDark ? 'bg-zinc-800/50 hover:bg-zinc-700/50' : 'bg-white/50 hover:bg-white/70'} backdrop-blur-sm transform hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer`}
            whileHover={{
              boxShadow: isDark ? '0 4px 12px rgba(255,255,255,0.1)' : '0 4px 12px rgba(0,0,0,0.1)',
            }}
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-5 h-5 text-yellow-400" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-5 h-5 text-zinc-700" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      {/* Logo with glow effect */}
   <motion.div
          className={`font-bold text-2xl flex lg:justify-center bg-gradient-to-r ${isDark
              ? "from-white via-zinc-300 to-white"
              : "from-zinc-900 via-zinc-700 to-zinc-900"
            } bg-clip-text text-transparent hover:scale-110 transition-transform duration-200 items-center gap-2 cursor-pointer`}
          whileHover={{
            filter: isDark
              ? "drop-shadow(0 0 8px rgba(255,255,255,0.3))"
              : "drop-shadow(0 0 8px rgba(0,0,0,0.3))",
          }}
        >
          {/* Random Logo Image */}
          <img src={randomIcon} alt="Logo Icon" className="w-[60px] h-[60px] object-contain" />

          {/* Logo Text */}

        </motion.div>
        {/* CTA Button with gradient glow */}
     <div className="hidden md:flex items-center justify-end gap-5">
      {socials.map((item, i) => (
        <motion.a
          key={i}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-xl ${
            isDark ? "text-white" : "text-zinc-900"
          } cursor-pointer group`}
          whileHover={{
            scale: 1.2,
            y: -2,
          }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.span
            className="relative flex items-center justify-center"
            whileHover={{
              color: isDark ? "#60a5fa" : "#2563eb", // blue glow
              textShadow: isDark
                ? "0 0 10px rgba(96,165,250,0.8)"
                : "0 0 10px rgba(37,99,235,0.8)",
            }}
          >
            {item.icon}
          </motion.span>
        </motion.a>
      ))}
    </div>


        {/* Mobile Menu Button */}
        <motion.button
          className={`md:hidden flex justify-end p-2 rounded-xl  ${isDark ? 'hover:bg-zinc-800/50' : 'hover:bg-white/50'} backdrop-blur-sm active:scale-95 transition-all duration-200 cursor-pointer`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          whileHover={{ boxShadow: isDark ? '0 4px 12px rgba(255,255,255,0.1)' : '0 4px 12px rgba(0,0,0,0.1)' }}
        >
          <AnimatePresence mode="wait">
            {isMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className={`w-6 h-6 ${isDark ? 'text-white' : 'text-zinc-900'}`} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className={`w-6 h-6 ${isDark ? 'text-white' : 'text-zinc-900'}`} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>

      {/* Mobile Menu with glassmorphism */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className={`md:hidden absolute top-full left-0 right-0 ${isDark ? 'bg-zinc-900/90 border-b border-zinc-700/50' : 'bg-white/90 border-b border-zinc-200/50'} backdrop-blur-xl shadow-2xl`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 py-4 space-y-2">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className={`block py-3 px-4 ${isDark ? 'text-zinc-300 hover:text-white hover:bg-zinc-800/70' : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/70'} rounded-lg transform hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer font-medium`}
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.name}
                </motion.a>
              ))}

              {/* Mobile Theme Toggle */}
              <motion.button
                onClick={toggleTheme}
                className={`w-full py-3 px-4 ${isDark ? 'bg-zinc-800/50 hover:bg-zinc-700/50 text-zinc-300' : 'bg-white/50 hover:bg-white/70 text-zinc-700'} rounded-lg transform hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer font-medium flex items-center justify-center gap-2`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navigation.length * 0.1 }}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </motion.button>

              <motion.a
                href={ctaHref}
                className={`block w-full text-center px-6 py-3 ${isDark ? 'bg-gradient-to-r from-blue-600 to-blue-700' : 'bg-gradient-to-r from-zinc-900 to-zinc-800'} text-white rounded-xl mt-4 transform hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer font-semibold shadow-lg`}
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {ctaText}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

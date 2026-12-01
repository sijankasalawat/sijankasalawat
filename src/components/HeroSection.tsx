import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import profileImage from '../assets/images/sijan3.jpg';
import { TypeAnimation } from 'react-type-animation';
import { AnimatedNumber } from './ui/AnimatedNumber';
import logo1 from "../assets/logo/kao logo.c71576289ad4f1dcdde6.png";
import logo2 from "../assets/logo/kritikaLogo.png";
import logo3 from "../assets/logo/logo-B3OHmgN8.png"
import logo4 from "../assets/logo/logo-DOGMzhnq.png"
import logo5 from "../assets/logo/logo.82ca0296d7dca4f0dbd1.png"
import Advatage from './Advatage';

const stats = [
  { label: 'YEARS OF EXPERIENCE', value: 2, duration: undefined },
  { label: 'SATISFACTION CLIENTS', value: 38, duration: 2 },
  { label: 'CLIENTS ON WORLDWIDE', value: 2, duration: 1.5 },
  { label: 'PROJECTS DONE', value: 10, duration: 2 },
];

export const HeroSection: React.FC = () => {
  const { isDark } = useThemeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  const labelClass = `font-medium ${isDark ? 'text-gray-200' : 'text-zinc-400'}`;
  const bioTextClass = `text-xl md:text-2xl font-light font-brawler pt-4 lg:pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'}`;
  const slideIn = {
    initial: { opacity: 0, x: -50 },
    animate: isInView ? { opacity: 1, x: 0 } : {},
    transition: { duration: 0.8, ease: 'easeOut' as const },
  };
  const headingSize = 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl';

  return (
    <section
      id="home"
      ref={containerRef}
      className={`relative min-h-screen items-center justify-center px-4 sm:px-6 py-20 overflow-hidden ${isDark
        ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950/30'
        : 'bg-gradient-to-br from-blue-50/30 via-slate-50/20 to-blue-100/30'
        }`}
    >
      <motion.div
        className="container mx-auto"
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Greeting */}
        <motion.div
          className="flex items-center gap-3 pt-10"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <span className={`text-base sm:text-lg font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Available for work</span>
        </motion.div>

        <div className="flex items-center justify-center min-h-[70vh] md:min-h-screen md:-mt-[100px]">
          <div className="w-full">
            {/* Main Title */}
            <motion.h1
              className={`${headingSize} font-medium leading-tight flex flex-wrap gap-x-3 lg:justify-center w-full`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className={`block font-brawler ${isDark ? 'text-white' : 'text-zinc-900'}`}>Sijan</span>
              <span className={`block font-brawler ${isDark ? 'text-white' : 'text-zinc-900'}`}>Kasalawat</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.div
              className={`${headingSize} font-brawler lg:flex lg:justify-center gap-4 leading-tight lg:mt-8 mt-3 w-full min-h-[2.5em] sm:min-h-[1.25em] ${isDark ? 'text-white' : 'text-zinc-900'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span className="hidden lg:block">I am</span>
              <TypeAnimation
                sequence={[
                  'Full Stack Developer',
                  2000,
                  'Data Analyst',
                  2000,
                  'Photographer ',
                  2000,
                ]}
                speed={50}
                deletionSpeed={40}
                repeat={Infinity}
                wrapper="span"
                className="inline-block bg-gradient-to-r from-blue-600 via-blue-500 to-sky-200 bg-clip-text text-transparent"
              />
            </motion.div>
            <motion.div className={`${headingSize} lg:mt-8 mt-3 font-brawler flex lg:justify-center`}>
              Based in Nepal
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="w-full items-center justify-center flex md:-mt-[100px]"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className={`w-6 h-6 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`} />
        </motion.div>
      </motion.div>

      <div className="relative z-10 container mx-auto">
        {/* Mobile: photo → bio → stats. Tablet: photo on top, bio | stats. Desktop: bio | photo | stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6 mt-10 items-start">
          {/* Biography / Contact / Service */}
          <div className="order-2 lg:order-1 min-w-0">
            <motion.div className={labelClass} {...slideIn}>BIOGRAPHY</motion.div>
            <motion.div className={bioTextClass} {...slideIn}>
              Design for users, develop for impact! I’m Sijan Kasalawat, a Full-stack Developer & Data Enthusiast.
            </motion.div>
            <motion.div className={`pt-8 lg:pt-10 ${labelClass}`} {...slideIn}>CONTACT</motion.div>
            <motion.div className={`${bioTextClass} break-words`} {...slideIn}>
              Kathmandu, Nepal <br />
              <span className="[overflow-wrap:anywhere] text-lg sm:text-xl lg:text-lg 2xl:text-xl">sijankasalawat333@gmail.com</span> <br />
              +977-981-000-0000
            </motion.div>
            <motion.div className={`pt-8 lg:pt-10 ${labelClass}`} {...slideIn}>SERVICE</motion.div>
            <motion.div className={bioTextClass} {...slideIn}>
              Software Development <br />Website Development <br />UI/UX Design
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            className="order-1 lg:order-2 md:col-span-2 relative flex items-center justify-center px-2 sm:px-10 lg:px-0"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Vertical Text - Left Side */}
            <motion.div
              className="absolute left-0 sm:left-10 top-1/3 -translate-y-1/2 sm:-translate-x-8 z-10 hidden sm:block"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              <span className="text-5xl lg:text-6xl font-bold text-blue-600/20 tracking-wider">PORTFOLIO</span>
            </motion.div>

            {/* Main Image Container */}
            <motion.div
              className="relative w-full max-w-xs sm:max-w-md lg:max-w-lg mt-4 lg:mt-10"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`relative rounded-full overflow-hidden shadow-2xl border-[1px] ${isDark ? 'border-gray-600' : 'border-zinc-400'}`}>
                <div className={`relative rounded-full overflow-hidden shadow-2xl border-[16px] sm:border-[25px] lg:border-[35px] ${isDark ? 'border-zinc-800' : 'border-white'}`}>
                  <motion.img
                    src={profileImage}
                    alt="Sijan Kasalawat"
                    className="w-full h-auto object-cover"
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent" />
              </div>

              {/* Floating Stats Card */}
              <motion.div
                className={`absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 backdrop-blur-md rounded-2xl shadow-2xl p-3 sm:p-6 border ${isDark
                  ? 'bg-zinc-800/90 border-zinc-700'
                  : 'bg-white/90 border-blue-100'
                  }`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-blue-600">2+</div>
                    <div className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Years Exp</div>
                  </div>
                  <div className={`w-px h-10 sm:h-12 ${isDark ? 'bg-zinc-700' : 'bg-zinc-200'}`} />
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-blue-600">10+</div>
                    <div className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Projects</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-blue-600 text-white px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-full shadow-xl font-semibold"
                initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.2 }}
                whileHover={{ rotate: 5, scale: 1.05 }}
              >
                Available Now
              </motion.div>
            </motion.div>

            {/* Vertical Text - Right Side */}
            <motion.div
              className="absolute right-0 sm:right-10 top-1/2 -translate-y-1/2 sm:translate-x-8 z-10 hidden sm:block"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              <span className={`text-5xl lg:text-6xl font-bold tracking-wider ${isDark ? 'text-white/10' : 'text-zinc-900/10'}`}>2025</span>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <div className="order-3 grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-8 lg:gap-y-10">
            {stats.map((s) => (
              <div key={s.label} className="md:text-right">
                <motion.div
                  className={`text-sm sm:text-base ${isDark ? 'text-gray-200' : 'text-zinc-500'}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  {s.label}
                </motion.div>
                <motion.div
                  className={`text-5xl lg:text-7xl font-thin font-brawler pt-3 lg:pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  <AnimatedNumber value={s.value} duration={s.duration} />
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Client logos */}
        <div className="flex flex-wrap justify-center sm:justify-evenly items-center gap-6 sm:gap-8 mt-16 py-10 md:mt-20 md:py-20">
          {[logo1, logo2, logo3, logo4, logo5].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt={`Client logo ${i + 1}`}
              className="h-14 w-24 sm:h-20 sm:w-36 object-contain grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110"
            />
          ))}
        </div>
        <hr className="border" />
        <Advatage />
      </div>

      {/* Decorative Elements with blue gradient orbs */}
      <motion.div
        className="absolute top-20 right-0 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-400/30 via-blue-500/30 to-blue-600/30 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.6, 0.4],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-0 sm:left-20 w-72 h-72 sm:w-[500px] sm:h-[500px] bg-gradient-to-br from-blue-500/30 via-blue-600/30 to-blue-400/30 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.3, 0.5, 0.3],
          rotate: [360, 180, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
};

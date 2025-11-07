import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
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

export const HeroSection: React.FC = () => {
  const { isDark } = useThemeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <section
      ref={containerRef}
      className={`relative min-h-screen  items-center justify-center px-6 py-20  overflow-hidden ${isDark
        ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950/30'
        : 'bg-gradient-to-br from-blue-50/30 via-slate-50/20 to-blue-100/30'
        }`}
    >
         <motion.div
            className=" container mx-auto"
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
              <span className={`text-lg font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Available for work</span>
            </motion.div>
<div className='flex items-center justify-center min-h-screen mt-[-100px]'>
  <div>


   {/* Main Title */}
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-medium leading-tight flex gap-3 lg:justify-center md:justify-start w-full "
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className={`block font-brawler  ${isDark ? 'text-white' : 'text-zinc-900'} `}
>Sijan</span>
              <span className={`block font-brawler  ${isDark ? 'text-white' : 'text-zinc-900'} `}>
                Kasalawat
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
  className={`text-5xl md:text-6xl  font-brawler lg:flex gap-4 leading-tight lg:text-center lg:mt-8 mt-3 w-full ${
    isDark ? 'text-white' : 'text-zinc-900'
  }`}
  initial={{ opacity: 0, y: 20 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6, delay: 0.5 }}
>
  <div className='text-5xl md:text-6xl lg:text-7xl hidden lg:block '>
I am
  </div>
  <TypeAnimation
    sequence={[
      'Full Stack Developer', // first text
      2000, // wait 2s
      'Data Analyst', // second text
      2000,
      'Photographer ', // third text
      2000,
      
    ]}
    speed={50} // typing speed
    deletionSpeed={40} // backspace speed
    repeat={Infinity} // loop forever
    wrapper="span"
    className="text-5xl md:text-6xl lg:text-7xl inline-block bg-gradient-to-r from-blue-600 via-blue-500 to-sky-200 bg-clip-text text-transparent"
  />
</motion.p>
<motion.div className="text-5xl lg:mt-8 mt-3 md:text-6xl lg:text-7xl font-brawler flex lg:justify-center ">
  Based in Nepal
</motion.div>

              </div>
               {/* Scroll Indicator */}
   

            </div>
            <motion.div
        className="w-full items-center justify-center flex mt-[-100px]"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ChevronDown className={`w-6 h-6 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`} />
      </motion.div>

            {/* CTA Buttons */}

          </motion.div>

      <div className=" relative z-10 container mx-auto ">
        
        <div className=" gap-12 items-center">
          {/* Left Side - Content */}
       
          <div className='grid grid-cols-4 mt-10'>
            <div>
              <motion.div className={`font-medium ${isDark ? 'text-gray-200' : 'text-zinc-400'}`} initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}>
                BIOGRAPHY
              </motion.div>
              <motion.div className={`text-2xl font-light font-brawler pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'} `} initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}>
Design for users, develop for impact! I’m Sijan Kasalawat, a Full-stack Developer & Data Enthusiast.              </motion.div>
              <motion.div className={`pt-10 font-medium ${isDark ? 'text-gray-200' : 'text-zinc-400'}`} initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}>
                CONTACT
              </motion.div>
              <motion.div className={`text-2xl font-light font-brawler pt-10  ${isDark ? 'text-gray-300' : 'text-zinc-700'} `} initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}>
                Kathmandu, Nepal <br />sijankasalawat333@gmail.com <br />+977-981-000-0000</motion.div>
              <motion.div className={`pt-10 font-medium ${isDark ? 'text-gray-200' : 'text-zinc-400'}`} initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}>
                SERVICE
              </motion.div>
              <motion.div className={`text-2xl font-light font-brawler pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'} `} initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}>
                Software Development <br />Website Development <br />UI/UX Design</motion.div>
            </div>

            <motion.div
              className="relative flex items-center justify-center col-span-2"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >



              {/* Vertical Text - Left Side */}
              <motion.div
                className="absolute left-10 top-1/3 -translate-y-1/2 -translate-x-8 z-10"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
              >
                <span className="text-6xl font-bold text-blue-600/20 tracking-wider">
                  PORTFOLIO
                </span>
              </motion.div>

              {/* Main Image Container */}
              <motion.div
                className="relative w-full max-w-lg mt-10"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Image with gradient border */}
                <div className={`relative rounded-full overflow-hidden shadow-2xl border-[1px]  ${isDark ? ' border-gray-600' : 'border-zinc-400'
                  }`}>
                  <div className={`relative rounded-full overflow-hidden shadow-2xl border-[35px]  ${isDark ? 'border-zinc-800' : 'border-white'
                    }`}>
                    <motion.img
                      src={profileImage}
                      alt="Professional Developer"
                      className={`w-full h-auto object-cover`}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={isInView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent" />
                </div>

                {/* Floating Stats Card */}
                <motion.div
                  className={`absolute -bottom-6 -left-6 backdrop-blur-md rounded-2xl shadow-2xl p-6 border ${isDark
                    ? 'bg-zinc-800/90 border-zinc-700'
                    : 'bg-white/90 border-blue-100'
                    }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">2+</div>
                      <div className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Years Exp</div>
                    </div>
                    <div className={`w-px h-12 ${isDark ? 'bg-zinc-700' : 'bg-zinc-200'}`} />
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">10+</div>
                      <div className={`text-xs mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Projects</div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Badge */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-blue-600 text-white px-6 py-3 rounded-full shadow-xl font-semibold"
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
                className="absolute right-10 top-1/2 -translate-y-1/2 translate-x-8 z-10"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
                style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
              >
                <span className={`text-6xl font-bold tracking-wider ${isDark ? 'text-white/10' : 'text-zinc-900/10'}`}>
                  2025
                </span>
              </motion.div>
            </motion.div>
         <div>
  <motion.div
    className={`flex justify-end ${isDark ? 'text-gray-200' : 'text-zinc-500'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    YEARS OF EXPERIENCE
  </motion.div>

  <motion.div
    className={`text-7xl flex justify-end font-thin font-brawler pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    <AnimatedNumber value={2} />
  </motion.div>

  <motion.div
    className={`mt-10 flex justify-end ${isDark ? 'text-gray-200' : 'text-zinc-500'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    SATISFACTION CLIENTS
  </motion.div>

  <motion.div
    className={`text-7xl flex justify-end font-thin font-brawler pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    <AnimatedNumber value={38} duration={2} />
  </motion.div>

  <motion.div
    className={`mt-10 flex justify-end ${isDark ? 'text-gray-200' : 'text-zinc-500'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    CLIENTS ON WORLDWIDE
  </motion.div>

  <motion.div
    className={`text-7xl flex justify-end font-thin font-brawler pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    <AnimatedNumber value={2} duration={1.5} />
  </motion.div>

  <motion.div
    className={`mt-10 flex justify-end ${isDark ? 'text-gray-200' : 'text-zinc-500'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    PROJECTS DONE
  </motion.div>

  <motion.div
    className={`text-7xl flex justify-end font-thin font-brawler pt-10 ${isDark ? 'text-gray-300' : 'text-zinc-700'}`}
    initial={{ opacity: 0, x: 50 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    <AnimatedNumber value={10} duration={2} />
  </motion.div>
</div>

          </div>
     

      
        </div>
   <div className="flex justify-evenly items-center gap-6 mt-20 pt-20 pb-20 ">
  {[logo1, logo2, logo3, logo4, logo5].map((logo, i) => (
    <img
      key={i}
      src={logo}
      alt={`logo-${i}`}
      className="h-20 w-36 object-contain grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110"
    />
  ))}
</div>
<hr className='border'/>
<Advatage/>
      </div>

     

      {/* Decorative Elements with blue gradient orbs */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400/30 via-blue-500/30 to-blue-600/30 rounded-full blur-3xl"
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
        className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-blue-500/30 via-blue-600/30 to-blue-400/30 rounded-full blur-3xl"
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

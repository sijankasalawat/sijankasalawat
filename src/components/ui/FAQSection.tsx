import React, { useRef, } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import PosterSection from '../PosterSection';
import book from "../../assets/images/Screenshot_2025-10-31_003311-removebg-preview.png"
import { Instagram } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { isDark } = useThemeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px 0px -100px 0px" });

  return (
    <section
      ref={containerRef}
      id="photography"
      className={`py-24 px-6 ${isDark ? 'bg-zinc-900' : 'bg-zinc-50'}`}
    >
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <motion.h2
            className={`text-5xl md:text-6xl font-medium font-brawler mb-6 ${isDark ? 'text-white' : 'text-zinc-900'}`}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
           My Photography Collection
          </motion.h2>
          <motion.p
            className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            A curated collection of creative photography showcasing modern architecture and artistic perspectives
          </motion.p>
            <motion.p
            className={`text-2xl max-w-2xl mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className='flex  justify-center items-center gap-2'>
    <Instagram className="w-6 h-6" />
            @justclick3339
            </div>
        

          </motion.p>
        </div>

        {/* Masonry Grid with stacked animation */}

      </div>

      <PosterSection />
      <div className='relative flex justify-center mt-[-100px]'>
        <img src={book} alt='book' className=' h-full object-cover' />
      </div>



      {/* Fullscreen Modal Lightbox */}

    </section>
  );
};

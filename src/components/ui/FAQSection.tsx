import React, { useRef, } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { PhotoGallery } from '../photo/PhotoGallery';
import { contact } from '../../data/profile';

// Every file named photo<number>.(png|jpg|jpeg|webp) in src/assets/images is picked up
// automatically, in number order — drop in photo9.jpg and it joins the album.
const photoFiles = import.meta.glob('../../assets/images/photo*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const photos = Object.entries(photoFiles)
  .map(([path, src]) => ({ n: Number(path.match(/photo(\d+)/)?.[1] ?? 0), src }))
  .sort((a, b) => a.n - b.n)
  .map(({ n, src }) => ({ src, alt: `Photograph ${n} from my collection` }));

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
      className={`py-16 md:py-24 overflow-x-clip ${isDark ? 'bg-zinc-900' : 'bg-zinc-50'}`}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 md:mb-16 text-center">
          <motion.h2
            className={`text-4xl md:text-6xl font-medium font-brawler mb-6 ${isDark ? 'text-white' : 'text-zinc-900'}`}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
           My Photography Collection
          </motion.h2>
          <motion.p
            className={`text-lg md:text-xl max-w-2xl mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            A curated collection of creative photography showcasing modern architecture and artistic perspectives
          </motion.p>
          <motion.div
            className={`text-xl md:text-2xl max-w-2xl mx-auto mt-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className='inline-flex justify-center items-center gap-2 rounded-full px-4 py-1 transition-colors hover:text-pink-500'
            >
              <Instagram className="w-6 h-6" aria-hidden />
              @justclick3339
            </a>
          </motion.div>
        </div>

        {/* Masonry Grid with stacked animation */}

      </div>

      <PhotoGallery photos={photos} book={book} />

    </section>
  );
};

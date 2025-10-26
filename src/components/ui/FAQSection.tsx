import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';

export const FAQSection: React.FC = () => {
  const { isDark } = useThemeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px 0px -100px 0px" });

  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const photos = [
    { url: 'https://images.unsplash.com/photo-1708100464361-0cd6c35c5620?w=800&auto=format&fit=crop', title: 'Modern Architecture', span: 'row-span-2' },
    { url: 'https://images.unsplash.com/photo-1632904776796-22b5435c4bb5?w=600&auto=format&fit=crop', title: 'Contemporary Design', span: 'row-span-1' },
    { url: 'https://images.unsplash.com/photo-1589914773820-df16a4b5f449?w=600&auto=format&fit=crop', title: 'Urban Landscape', span: 'row-span-1' },
    { url: 'https://images.unsplash.com/photo-1742653513945-574165b8b263?w=700&auto=format&fit=crop', title: 'Geometric Forms', span: 'row-span-2' },
    { url: 'https://images.unsplash.com/photo-1646070262819-b8a734637523?w=600&auto=format&fit=crop', title: 'Colorful Structures', span: 'row-span-1' },
    { url: 'https://images.unsplash.com/photo-1672698862163-5fa80dee8d1a?w=600&auto=format&fit=crop', title: 'Minimal Elegance', span: 'row-span-1' },
    { url: 'https://images.unsplash.com/photo-1679882779946-240701eeb54f?w=700&auto=format&fit=crop', title: 'Creative Spaces', span: 'row-span-2' },
    { url: 'https://images.unsplash.com/photo-1635689773969-521e6b8b686c?w=900&auto=format&fit=crop', title: 'Reflective Art', span: 'row-span-1 col-span-2' },
  ];

  // Framer Motion variants for stacked animation
  const photoVariants = {
    hidden: { opacity: 0, scale: 0.8, x: 0, y: 0 },
    visible: (custom: number) => ({
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        delay: custom * 0.1,
        type: 'spring',
        stiffness: 200,
        damping: 20,
      },
    }),
  };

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
            className={`text-5xl md:text-6xl font-bold mb-6 ${isDark ? 'text-white' : 'text-zinc-900'}`}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Photography
          </motion.h2>
          <motion.p
            className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            A curated collection of creative photography showcasing modern architecture and artistic perspectives
          </motion.p>
        </div>

        {/* Masonry Grid with stacked animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px] relative">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${photo.span}`}
              variants={photoVariants}
              custom={index}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              onClick={() => setSelectedImage(index)}
              style={{ position: 'relative' }}
            >
              {/* Image */}
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white text-xl font-semibold">{photo.title}</h3>
              </div>

              {/* Blue accent on hover */}
              <div className="absolute inset-0 border-4 border-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors cursor-pointer z-10"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-white" />
            </motion.button>

            {/* Expanded Image */}
            <motion.div
              className="relative max-w-6xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[selectedImage].url.replace(/w=\d+/, 'w=1600')}
                alt={photos[selectedImage].title}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />

              {/* Image Info */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 rounded-b-2xl"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-white text-3xl font-bold mb-2">
                  {photos[selectedImage].title}
                </h3>
                <p className="text-white/80 text-lg">
                  Image {selectedImage + 1} of {photos.length}
                </p>
              </motion.div>
            </motion.div>

            {/* Navigation hint */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/60 text-sm">
              Click anywhere to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

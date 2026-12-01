import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion, type MotionValue,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, X, LayoutGrid, Layers, Maximize2 } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';

export type Photo = { src: string; alt: string };

/* ------------------------------------------------------------------
   Collage: the photos start as a messy stack and fan out into a
   scattered wall as you scroll the page (no inner scroll trap).
   Grid: a clean masonry layout. Both open a full-screen lightbox.
------------------------------------------------------------------ */

// Deterministic "random" so the layout is stable between renders.
const seeded = (i: number, salt: number) => {
  const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v) - 0.5; // -0.5 … 0.5
};

function useViewport() {
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const on = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return size;
}

/* ------------------------------------------------------------------
   Album: an open photo book sits at the bottom of the screen. As you
   scroll, photos rise out of its pages one by one and land on a messy
   pile above it, each at its own angle.
------------------------------------------------------------------ */
const PileCard: React.FC<{
  photo: Photo;
  index: number;
  total: number;
  progress: MotionValue<number>;
  /** Offset from the pile centre to the book's spine, where photos emerge. */
  origin: { x: number; y: number };
  onOpen: () => void;
}> = ({ photo, index, total, progress, origin, onOpen }) => {
  const { w } = useViewport();

  // Where it rests on the pile.
  const restX = seeded(index, 1) * Math.min(w * 0.16, 130);
  const restY = seeded(index, 2) * 50;
  const restRotate = seeded(index, 3) * 28;
  // Each photo peeks out of a slightly different spot between the pages.
  const outX = origin.x + seeded(index, 4) * Math.min(w * 0.2, 160);
  const outRotate = seeded(index, 5) * 10;

  // Equal scroll slice per photo: rise out of the book, overshoot a little, settle.
  const step = 1 / total;
  const start = index * step;
  const lift = start + step * 0.45;
  const end = start + step * 0.85;

  const spring = { stiffness: 140, damping: 22, mass: 0.7 };
  const x = useSpring(useTransform(progress, [start, lift, end], [outX, (outX + restX) / 2, restX]), spring);
  const y = useSpring(useTransform(progress, [start, lift, end], [origin.y, restY - 90, restY]), spring);
  const rotate = useSpring(useTransform(progress, [start, lift, end], [outRotate, -restRotate * 0.5, restRotate]), spring);
  const scale = useSpring(useTransform(progress, [start, lift, end], [0.3, 1.06, 1]), spring);
  const opacity = useTransform(progress, [start, start + step * 0.08], [0, 1]);

  return (
    <motion.div className="absolute" style={{ x, y, rotate, scale, opacity, zIndex: index + 1 }}>
      {/* Plain div does the centring — framer's hover transform would override a translate on the button */}
      <div className="-translate-x-1/2 -translate-y-1/2">
      <motion.button
        type="button"
        onClick={onOpen}
        whileHover={{ y: -10, scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className="group relative block rounded-lg bg-white p-2 sm:p-3 pb-8 sm:pb-12 shadow-2xl shadow-black/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/60"
        aria-label={`Open ${photo.alt}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading={index < 2 ? 'eager' : 'lazy'}
          draggable={false}
          className="w-40 sm:w-52 lg:w-60 max-w-none max-h-[40vh] h-auto object-cover rounded-sm select-none"
        />
        <span className="absolute inset-x-0 bottom-2 sm:bottom-4 flex items-center justify-center gap-1 text-xs font-medium text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="w-3 h-3" aria-hidden /> View
        </span>
      </motion.button>
      </div>
    </motion.div>
  );
};

const Collage: React.FC<{ photos: Photo[]; book?: string; onOpen: (i: number) => void }> = ({ photos, book, onOpen }) => {
  const ref = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLImageElement>(null);
  const [origin, setOrigin] = useState({ x: 0, y: 300 });
  // 0 when the stage pins to the top of the screen, 1 when it un-pins.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const hint = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const bookScale = useTransform(scrollYProgress, [0, 0.08], [0.92, 1]);
  const glow = useTransform(scrollYProgress, [0, 0.05, 0.9, 1], [0.2, 0.9, 0.9, 0.4]);
  const [count, setCount] = useState(0);
  const { isDark } = useThemeStore();

  // Measure where the book's spine is relative to the pile centre.
  useEffect(() => {
    const measure = () => {
      const a = anchorRef.current?.getBoundingClientRect();
      const b = bookRef.current?.getBoundingClientRect();
      if (!a || !b || !b.height) return;
      setOrigin({ x: b.left + b.width * 0.49 - a.left, y: b.top + b.height * 0.45 - a.top });
    };
    measure();
    const img = bookRef.current;
    img?.addEventListener('load', measure);
    window.addEventListener('resize', measure);
    return () => {
      img?.removeEventListener('load', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(
    () =>
      scrollYProgress.on('change', (v) => {
        const step = 1 / photos.length;
        setCount(Math.max(0, Math.min(photos.length, Math.floor((v + step * 0.55) / step))));
      }),
    [scrollYProgress, photos.length]
  );

  return (
    // ~45vh of scrolling per photo
    <div ref={ref} className="relative" style={{ height: `${100 + photos.length * 45}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Soft light spilling out of the open book */}
        <motion.div
          aria-hidden
          style={{ opacity: glow }}
          className="pointer-events-none absolute left-1/2 bottom-[6vh] h-[45vh] w-[min(90vw,720px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_bottom,rgba(250,204,21,0.35),transparent_65%)] blur-2xl"
        />

        {/* Pile centre — photos are positioned relative to this point */}
        <div ref={anchorRef} className="absolute left-1/2 top-[40%] h-0 w-0">
          {photos.map((p, i) => (
            <PileCard key={p.src} photo={p} index={i} total={photos.length} progress={scrollYProgress} origin={origin} onOpen={() => onOpen(i)} />
          ))}
        </div>

        {/* The book sits in front, so photos look like they slide out from between its pages */}
        {book && (
          <motion.img
            ref={bookRef}
            src={book}
            alt="Photo book"
            style={{ scale: bookScale, x: '-50%' }}
            className="pointer-events-none absolute left-1/2 bottom-[3vh] z-[60] w-[min(92vw,720px)] select-none drop-shadow-2xl"
            draggable={false}
          />
        )}

        <span
          className={`absolute left-4 sm:left-8 bottom-8 z-[70] rounded-full px-3 py-1 text-sm font-semibold tabular-nums backdrop-blur ${isDark ? 'bg-zinc-800/80 text-zinc-300' : 'bg-white/90 text-zinc-700 shadow'}`}
          aria-live="polite"
        >
          {count} / {photos.length}
        </span>
        <motion.p
          style={{ opacity: hint, x: '-50%' }}
          className={`pointer-events-none absolute top-[35%] left-1/2 z-[70] whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium backdrop-blur ${isDark ? 'bg-zinc-800/80 text-zinc-300' : 'bg-white/80 text-zinc-600 shadow'}`}
        >
          Scroll to open the album
        </motion.p>
      </div>
    </div>
  );
};

const Grid: React.FC<{ photos: Photo[]; onOpen: (i: number) => void }> = ({ photos, onOpen }) => (
  <div className="container mx-auto max-w-6xl px-4 sm:px-6 columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4">
    {photos.map((p, i) => (
      <motion.button
        key={p.src}
        type="button"
        onClick={() => onOpen(i)}
        className="group relative mb-3 sm:mb-4 block w-full overflow-hidden rounded-2xl break-inside-avoid focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/60"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: 'easeOut' }}
        aria-label={`Open ${p.alt}`}
      >
        <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-auto transition-transform duration-700 group-hover:scale-110" />
        <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-3 opacity-100 [@media(hover:hover)]:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="rounded-full bg-white/90 p-2 text-zinc-900"><Maximize2 className="w-4 h-4" aria-hidden /></span>
        </span>
      </motion.button>
    ))}
  </div>
);

const Lightbox: React.FC<{ photos: Photo[]; index: number; onClose: () => void; onIndex: (i: number) => void }> = ({ photos, index, onClose, onIndex }) => {
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback(
    (step: number) => {
      setDir(step);
      onIndex((index + step + photos.length) % photos.length);
    },
    [index, photos.length, onIndex]
  );

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  const photo = photos[index];
  const navBtn = 'absolute top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur hover:bg-white/25 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${photos.length}`}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between p-4 text-white" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm font-medium tabular-nums text-white/70">{index + 1} / {photos.length}</span>
        <button ref={closeRef} type="button" onClick={onClose} className="rounded-full bg-white/10 p-2 hover:bg-white/25 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40" aria-label="Close">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-20">
        <button type="button" className={`${navBtn} left-2 sm:left-6`} onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d * 120, opacity: 0, scale: 0.95 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: d * -120, opacity: 0, scale: 0.95 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl cursor-grab active:cursor-grabbing select-none"
            draggable={false}
          />
        </AnimatePresence>
        <button type="button" className={`${navBtn} right-2 sm:right-6`} onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex justify-center gap-2 overflow-x-auto p-4" onClick={(e) => e.stopPropagation()}>
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => { setDir(i > index ? 1 : -1); onIndex(i); }}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            className={`h-14 w-10 sm:h-16 sm:w-12 shrink-0 overflow-hidden rounded-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${i === index ? 'ring-2 ring-white opacity-100 scale-105' : 'opacity-40 hover:opacity-80'}`}
          >
            <img src={p.src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export const PhotoGallery: React.FC<{ photos: Photo[]; book?: string }> = ({ photos, book }) => {
  const { isDark } = useThemeStore();
  const reduceMotion = useReducedMotion();
  const canCollage = !reduceMotion;
  const [view, setView] = useState<'collage' | 'grid'>('collage');
  const [open, setOpen] = useState<number | null>(null);
  const effective = canCollage ? view : 'grid';

  return (
    <div>
      {canCollage && (
        <div role="tablist" aria-label="Gallery layout" className={`mx-auto mb-8 flex w-fit gap-1 rounded-full p-1 ${isDark ? 'bg-zinc-800' : 'bg-white shadow'}`}>
          {([['collage', 'Pile', Layers], ['grid', 'Grid', LayoutGrid]] as const).map(([id, label, Icon]) => (
            <button
              key={id}
              role="tab"
              aria-selected={view === id}
              onClick={() => setView(id)}
              className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${view === id ? 'text-white' : isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'}`}
            >
              {view === id && <motion.span layoutId="gallery-view" className="absolute inset-0 rounded-full bg-blue-600" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <Icon className="relative w-4 h-4" aria-hidden />
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div key={effective} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          {effective === 'collage' ? (
            <Collage photos={photos} book={book} onOpen={setOpen} />
          ) : (
            <>
              <Grid photos={photos} onOpen={setOpen} />
              {book && <img src={book} alt="Photo book" loading="lazy" className="mx-auto mt-8 w-full max-w-3xl h-auto px-4 object-contain" />}
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Portal: the page-transition wrapper is transformed, which would break position: fixed */}
      {createPortal(
        <AnimatePresence>
          {open !== null && <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default PhotoGallery;

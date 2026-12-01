// SpreadItem.tsx
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useAnimation,
} from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";

type SpreadPosterProps = {
  src: string;
  index: number;
  instaUrl?: string;
  scrollRef: React.RefObject<HTMLElement>;
};

/* --------------------------------------------------------------
   Generate a value **once** per component instance
-------------------------------------------------------------- */
const useOnce = <T,>(factory: () => T): T => {
  const ref = useRef<T | null>(null);
  if (ref.current === null) ref.current = factory();
  return ref.current;
};

export const SpreadPoster: React.FC<SpreadPosterProps> = ({
  src,
  index,
  instaUrl,
  scrollRef,
}) => {
  /* ---------- 1. Scroll (container) ---------- */
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    offset: ["start end", "end start"],
  });

  /* ---------- 2. Random START positions (once) ---------- */
  const initialX = useOnce(() => (Math.random() - 0.5) * 120); // tighter stack
  const initialY = useOnce(() => (Math.random() - 0.5) * 120);
  const initialRotate = useOnce(() => (Math.random() - 0.5) * 15);

  /* ---------- 3. Random END positions (once, different from start) ---------- */
  const maxSpread = Math.min(window.innerWidth, 900) * 0.8;
  const spreadX = useOnce(() => (Math.random() - 0.5) * maxSpread);
  const spreadY = useOnce(() => (Math.random() - 0.5) * maxSpread);
  const spreadRotate = useOnce(() => (Math.random() - 0.5) * 90);

  /* ---------- 4. FAST X/Y – direct transform (no spring lag) ---------- */
  const x = useTransform(scrollYProgress, [0, 1], [initialX, spreadX]);
  const y = useTransform(scrollYProgress, [0, 1], [initialY, spreadY]);

  /* ---------- 5. Spring for rotate & scale only ---------- */
  const rotate = useSpring(
    useTransform(scrollYProgress, [0, 1], [initialRotate, spreadRotate]),
    { stiffness: 300, damping: 20 }
  );
  const scrollScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [0.9, 1.3]),
    { stiffness: 300, damping: 20 }
  );

  /* ---------- 6. Drag (syncs with fast x/y) ---------- */
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const controls = useAnimation();

  useEffect(() => {
    const unsubX = x.on("change", (v) => dragX.set(v));
    const unsubY = y.on("change", (v) => dragY.set(v));
    return () => {
      unsubX();
      unsubY();
    };
  }, [x, y, dragX, dragY]);

  const handleDragEnd = () => {
    controls.start({
      x: x.get(),
      y: y.get(),
      transition: { type: "spring", stiffness: 400, damping: 25 },
    });
  };

  /* ---------- 7. Hover ---------- */
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="absolute cursor-grab active:cursor-grabbing pointer-events-auto select-none"
      style={{
        x: dragX,
        y: dragY,
        rotate,
      }}
      drag
      dragMomentum={false}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      animate={controls}
      animate={{
        scale: hovered ? scrollScale.get() * 1.1 : scrollScale.get(),
      }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={src}
        alt={`Photo ${index + 1}`}
        className="w-32 sm:w-40 lg:w-48 h-auto object-cover rounded-lg shadow-md"
        draggable={false}
      />

      {instaUrl && (
        <motion.a
          href={instaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2 right-2 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 0.9 : 0 }}
          transition={{ duration: 0.15 }}
        >
          <FaInstagram size={20} />
        </motion.a>
      )}
    </motion.div>
  );
};
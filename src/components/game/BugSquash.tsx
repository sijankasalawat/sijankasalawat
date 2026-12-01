import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Bug, Sparkles, Star, Play, RotateCcw, Trophy, Timer, Zap } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';

/* ------------------------------------------------------------------
   Bug Squash — squash bugs before they ship, but never squash a feature.
   9 slots, 30-second rounds, combos up to x5, best score saved locally.
------------------------------------------------------------------ */

type Kind = 'bug' | 'golden' | 'feature';
type Slot = { kind: Kind; id: number; born: number; ttl: number } | null;
type Popup = { id: number; slot: number; text: string; good: boolean };
type Phase = 'ready' | 'playing' | 'over';

const ROUND_MS = 30_000;
const TICK_MS = 50;
const SLOTS = 9;
const BEST_KEY = 'bug-squash-best';

const POINTS: Record<Kind, number> = { bug: 10, golden: 50, feature: -20 };

// Keyboard: the numpad layout (7 8 9 / 4 5 6 / 1 2 3) and Q W E / A S D / Z X C both map to the 3x3 grid.
const KEYS: Record<string, number> = {
  '7': 0, '8': 1, '9': 2, '4': 3, '5': 4, '6': 5, '1': 6, '2': 7, '3': 8,
  q: 0, w: 1, e: 2, a: 3, s: 4, d: 5, z: 6, x: 7, c: 8,
};
const KEY_LABELS = ['Q', 'W', 'E', 'A', 'S', 'D', 'Z', 'X', 'C'];

const RANKS: [number, string][] = [
  [0, 'Intern'],
  [150, 'Junior Debugger'],
  [350, 'Mid-level Exterminator'],
  [600, 'Senior Bug Hunter'],
  [900, 'Staff Squasher'],
  [1300, '10x Engineer'],
];
const rankFor = (score: number) => [...RANKS].reverse().find(([min]) => score >= min)![1];

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function writeBest(v: number) {
  try {
    localStorage.setItem(BEST_KEY, String(v));
  } catch {
    /* storage unavailable — best score just won't persist */
  }
}

export const BugSquash: React.FC = () => {
  const { isDark } = useThemeStore();
  const reduceMotion = useReducedMotion();

  const [phase, setPhase] = useState<Phase>('ready');
  const [slots, setSlots] = useState<Slot[]>(() => Array(SLOTS).fill(null));
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_MS);
  const [best, setBest] = useState(readBest);
  const [isNewBest, setIsNewBest] = useState(false);
  const [popups, setPopups] = useState<Popup[]>([]);
  const [stats, setStats] = useState({ squashed: 0, escaped: 0, features: 0 });
  const [shake, setShake] = useState(0);

  // Mutable game state the timer loop reads without re-subscribing.
  const g = useRef({ slots: Array(SLOTS).fill(null) as Slot[], start: 0, nextSpawn: 0, id: 0, combo: 0, score: 0 });

  const multiplier = Math.min(1 + Math.floor(combo / 3), 5);

  const addPopup = (slot: number, text: string, good: boolean) => {
    const id = ++g.current.id;
    setPopups((p) => [...p, { id, slot, text, good }]);
    window.setTimeout(() => setPopups((p) => p.filter((x) => x.id !== id)), 700);
  };

  const start = useCallback(() => {
    const now = performance.now();
    g.current = { slots: Array(SLOTS).fill(null), start: now, nextSpawn: now + 400, id: 0, combo: 0, score: 0 };
    setSlots(g.current.slots);
    setScore(0);
    setCombo(0);
    setTimeLeft(ROUND_MS);
    setStats({ squashed: 0, escaped: 0, features: 0 });
    setIsNewBest(false);
    setPopups([]);
    setPhase('playing');
  }, []);

  // Game loop
  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      const s = g.current;
      const now = performance.now();
      const elapsed = now - s.start;
      const progress = Math.min(elapsed / ROUND_MS, 1); // 0 → 1, drives difficulty
      let changed = false;
      const next = [...s.slots];

      // Expire old items — an escaped bug breaks the combo.
      next.forEach((item, i) => {
        if (item && now - item.born > item.ttl) {
          if (item.kind !== 'feature') {
            s.combo = 0;
            setCombo(0);
            setStats((st) => ({ ...st, escaped: st.escaped + 1 }));
          }
          next[i] = null;
          changed = true;
        }
      });

      // Spawn — faster and shorter-lived as the round goes on.
      if (now >= s.nextSpawn) {
        const free = next.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0);
        if (free.length) {
          const slot = free[Math.floor(Math.random() * free.length)];
          const r = Math.random();
          const kind: Kind = r < 0.08 ? 'golden' : r < 0.08 + 0.12 + progress * 0.1 ? 'feature' : 'bug';
          const baseTtl = 1400 - progress * 650;
          const ttl = kind === 'golden' ? baseTtl * 0.6 : kind === 'feature' ? baseTtl * 1.3 : baseTtl;
          next[slot] = { kind, id: ++s.id, born: now, ttl };
          changed = true;
        }
        s.nextSpawn = now + (750 - progress * 430) * (0.7 + Math.random() * 0.6);
      }

      if (changed) {
        s.slots = next;
        setSlots(next);
      }

      const left = Math.max(ROUND_MS - elapsed, 0);
      setTimeLeft(left);
      if (left === 0) {
        s.slots = Array(SLOTS).fill(null);
        setSlots(s.slots);
        setPhase('over');
      }
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Save best score at game over
  useEffect(() => {
    if (phase !== 'over') return;
    const final = g.current.score;
    if (final > best) {
      setBest(final);
      writeBest(final);
      setIsNewBest(true);
    }
  }, [phase, best]);

  const hit = useCallback(
    (i: number) => {
      if (phase !== 'playing') return;
      const s = g.current;
      const item = s.slots[i];
      if (!item) {
        // Whiffed — clicking an empty slot breaks the combo.
        s.combo = 0;
        setCombo(0);
        return;
      }
      const next = [...s.slots];
      next[i] = null;
      s.slots = next;
      setSlots(next);

      if (item.kind === 'feature') {
        s.combo = 0;
        s.score = Math.max(0, s.score + POINTS.feature);
        setCombo(0);
        setScore(s.score);
        setStats((st) => ({ ...st, features: st.features + 1 }));
        setShake((n) => n + 1);
        addPopup(i, `${POINTS.feature}`, false);
        return;
      }
      s.combo += 1;
      const mult = Math.min(1 + Math.floor(s.combo / 3), 5);
      const pts = POINTS[item.kind] * mult;
      s.score += pts;
      setCombo(s.combo);
      setScore(s.score);
      setStats((st) => ({ ...st, squashed: st.squashed + 1 }));
      addPopup(i, `+${pts}`, true);
    },
    [phase]
  );

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (phase !== 'playing') {
        if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === document.body) {
          e.preventDefault();
          start();
        }
        return;
      }
      const slot = KEYS[e.key.toLowerCase()];
      if (slot !== undefined) {
        e.preventDefault();
        hit(slot);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, hit, start]);

  const seconds = Math.ceil(timeLeft / 1000);
  const panel = isDark ? 'bg-zinc-900/80 border-zinc-800' : 'bg-white border-zinc-200';
  const muted = isDark ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div className={`relative mx-auto w-full max-w-md rounded-3xl border p-4 sm:p-6 shadow-2xl ${panel}`}>
      {/* HUD */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-6 text-center">
        <div className={`rounded-2xl px-2 py-3 ${isDark ? 'bg-zinc-800/70' : 'bg-zinc-100'}`}>
          <div className={`flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider ${muted}`}>
            <Zap className="w-3.5 h-3.5" aria-hidden /> Score
          </div>
          <motion.div key={score} initial={reduceMotion ? false : { scale: 1.25 }} animate={{ scale: 1 }} className="text-2xl sm:text-3xl font-bold tabular-nums" aria-live="polite">
            {score}
          </motion.div>
        </div>
        <div className={`rounded-2xl px-2 py-3 ${isDark ? 'bg-zinc-800/70' : 'bg-zinc-100'}`}>
          <div className={`flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider ${muted}`}>
            <Timer className="w-3.5 h-3.5" aria-hidden /> Time
          </div>
          <div className={`text-2xl sm:text-3xl font-bold tabular-nums ${phase === 'playing' && seconds <= 5 ? 'text-red-500' : ''}`}>{seconds}s</div>
        </div>
        <div className={`rounded-2xl px-2 py-3 ${isDark ? 'bg-zinc-800/70' : 'bg-zinc-100'}`}>
          <div className={`flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wider ${muted}`}>
            <Trophy className="w-3.5 h-3.5" aria-hidden /> Best
          </div>
          <div className="text-2xl sm:text-3xl font-bold tabular-nums">{best}</div>
        </div>
      </div>

      {/* Time bar + combo */}
      <div className="mb-4 sm:mb-6 flex items-center gap-3">
        <div className={`h-2 flex-1 overflow-hidden rounded-full ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-700 transition-[width] duration-100 ease-linear"
            style={{ width: `${(timeLeft / ROUND_MS) * 100}%` }}
          />
        </div>
        <motion.span
          key={multiplier}
          initial={reduceMotion ? false : { scale: 1.5, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          className={`min-w-[3.5rem] rounded-full px-3 py-1 text-center text-sm font-bold ${multiplier > 1 ? 'bg-amber-400 text-zinc-900' : isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500'}`}
        >
          x{multiplier}
        </motion.span>
      </div>

      {/* Board */}
      <motion.div
        key={shake}
        animate={shake && !reduceMotion ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
        transition={{ duration: 0.35 }}
        className="relative grid grid-cols-3 gap-2 sm:gap-3"
        role="group"
        aria-label="Game board"
      >
        {slots.map((item, i) => (
          <button
            key={i}
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              hit(i);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                hit(i);
              }
            }}
            disabled={phase !== 'playing'}
            aria-label={item ? `Slot ${i + 1}: ${item.kind === 'feature' ? 'feature — do not squash' : item.kind === 'golden' ? 'golden bug' : 'bug'}` : `Slot ${i + 1}: empty`}
            className={`relative aspect-square select-none touch-manipulation overflow-hidden rounded-2xl border-2 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50 ${isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-50'
              } ${phase === 'playing' ? 'cursor-crosshair' : 'cursor-default'}`}
          >
            {/* Terminal-ish window chrome */}
            <span className="absolute left-2 top-2 flex gap-1" aria-hidden>
              <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
            </span>
            <span className={`absolute right-2 top-1 text-[10px] font-mono hidden sm:block ${isDark ? 'text-zinc-700' : 'text-zinc-300'}`} aria-hidden>
              {KEY_LABELS[i]}
            </span>

            <AnimatePresence>
              {item && (
                <motion.span
                  key={item.id}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-1"
                  initial={reduceMotion ? { opacity: 0 } : { y: '70%', scale: 0.4, opacity: 0 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { scale: 1.6, opacity: 0, rotate: 25 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                >
                  {item.kind === 'bug' && <Bug className="w-1/2 h-1/2 text-red-500 drop-shadow" aria-hidden />}
                  {item.kind === 'golden' && (
                    <motion.span animate={reduceMotion ? undefined : { rotate: [0, -12, 12, 0] }} transition={{ repeat: Infinity, duration: 0.5 }} className="flex w-1/2 h-1/2">
                      <Bug className="w-full h-full text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.8)]" aria-hidden />
                    </motion.span>
                  )}
                  {item.kind === 'feature' && (
                    <>
                      <Sparkles className="w-2/5 h-2/5 text-emerald-500" aria-hidden />
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wide text-emerald-600">feature</span>
                    </>
                  )}
                  {/* Life bar */}
                  <motion.span
                    className={`absolute bottom-0 left-0 h-1 ${item.kind === 'feature' ? 'bg-emerald-500' : item.kind === 'golden' ? 'bg-amber-400' : 'bg-red-500'}`}
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: item.ttl / 1000, ease: 'linear' }}
                  />
                </motion.span>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {popups
                .filter((p) => p.slot === i)
                .map((p) => (
                  <motion.span
                    key={p.id}
                    className={`pointer-events-none absolute inset-x-0 top-1/3 text-center text-lg sm:text-xl font-black ${p.good ? 'text-blue-600' : 'text-red-500'}`}
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: -36, opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    aria-hidden
                  >
                    {p.text}
                  </motion.span>
                ))}
            </AnimatePresence>
          </button>
        ))}

        {/* Start / game-over overlay */}
        <AnimatePresence>
          {phase !== 'playing' && (
            <motion.div
              className={`absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl p-4 text-center backdrop-blur-md ${isDark ? 'bg-zinc-950/80' : 'bg-white/85'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {phase === 'ready' ? (
                <>
                  <motion.div animate={reduceMotion ? undefined : { y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
                    <Bug className="w-14 h-14 text-red-500" aria-hidden />
                  </motion.div>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-brawler">Bug Squash</h3>
                  <p className={`mt-2 max-w-xs text-sm ${muted}`}>Production is crawling with bugs. Squash them before they escape — but don't squash the features!</p>
                </>
              ) : (
                <>
                  <motion.div initial={reduceMotion ? false : { scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }}>
                    <Trophy className={`w-14 h-14 ${isNewBest ? 'text-amber-400' : 'text-blue-600'}`} aria-hidden />
                  </motion.div>
                  <p className={`mt-2 text-xs font-semibold uppercase tracking-[0.2em] ${muted}`}>{isNewBest ? 'New best score!' : 'Round over'}</p>
                  <p className="text-5xl font-black tabular-nums">{score}</p>
                  <p className="mt-1 font-brawler text-xl text-blue-600">{rankFor(score)}</p>
                  <p className={`mt-2 text-sm ${muted}`}>
                    {stats.squashed} squashed · {stats.escaped} escaped · {stats.features} features broken
                  </p>
                </>
              )}
              <button
                type="button"
                onClick={start}
                autoFocus={phase === 'over'}
                className="group mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40"
              >
                {phase === 'ready' ? <Play className="w-4 h-4" aria-hidden /> : <RotateCcw className="w-4 h-4 transition-transform group-hover:-rotate-90" aria-hidden />}
                {phase === 'ready' ? 'Start game' : 'Play again'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Legend */}
      <ul className={`mt-5 grid grid-cols-3 gap-2 text-center text-xs sm:text-sm ${muted}`}>
        <li className="flex flex-col items-center gap-1"><Bug className="w-5 h-5 text-red-500" aria-hidden /> Bug <b className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>+10</b></li>
        <li className="flex flex-col items-center gap-1"><Star className="w-5 h-5 text-amber-400" aria-hidden /> Golden bug <b className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>+50</b></li>
        <li className="flex flex-col items-center gap-1"><Sparkles className="w-5 h-5 text-emerald-500" aria-hidden /> Feature <b className="text-red-500">−20</b></li>
      </ul>
      <p className={`mt-4 text-center text-xs ${muted}`}>
        Every 3 hits in a row raises your multiplier (up to x5). Missing a bug or hitting a feature resets it.
        <span className="hidden sm:inline"> Keyboard: Q W E / A S D / Z X C or the number pad.</span>
      </p>
    </div>
  );
};

export default BugSquash;

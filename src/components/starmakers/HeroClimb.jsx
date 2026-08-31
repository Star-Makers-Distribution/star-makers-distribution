import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';

// Five steps of the staircase — each step the artist climbs in turn.
const STEPS = [
  { x: 0, y: 0 },
  { x: 18, y: 18 },
  { x: 36, y: 36 },
  { x: 54, y: 54 },
  { x: 72, y: 72 },
];

// Per-step durations scale with position in the sequence so the climb feels
// like effort then a triumphant pause at the summit before resetting.
const STEP_DURATIONS = [0.7, 0.7, 0.7, 0.7, 0.9];

export default function HeroClimb() {
  const reduce = useReducedMotion();

  const climbKeyframes = reduce
    ? { x: STEPS[STEPS.length - 1].x, y: STEPS[STEPS.length - 1].y }
    : { x: STEPS.map((s) => s.x), y: STEPS.map((s) => s.y), transition: { duration: 5, times: STEPS.map((_, i) => i / (STEPS.length - 1)), ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.2 } };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
      <div className="relative h-[360px] w-[300px]">
        {/* Staircase */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="climbStep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFD400" stopOpacity="0.5" />
              <stop offset="1" stopColor="#FFD400" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          {STEPS.map((s, i) => (
            <rect
              key={i}
              x={s.x}
              y={90 - s.y}
              width={82 - s.x + 8}
              height={i === 0 ? 10 : STEPS[i - 1].y - s.y + 0.5}
              fill="url(#climbStep)"
              stroke="#FFD400"
              strokeOpacity="0.35"
              strokeWidth="0.4"
            />
          ))}
        </svg>

        {/* Summit crown/star */}
        <motion.div
          className="absolute right-6 top-1"
          animate={reduce ? {} : { scale: [1, 1.18, 1], opacity: [0.8, 1, 0.8] }}
          transition={reduce ? {} : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="grid h-12 w-12 place-items-center rounded-full bg-[#FFD400] shadow-[0_0_30px_6px_rgba(255,212,0,0.55)]">
            <Star size={22} className="text-black" fill="#000" strokeWidth={2.5} />
          </div>
        </motion.div>

        {/* Climbing artist figure */}
        <motion.div
          className="absolute bottom-[8%]"
          style={{ left: '4%' }}
          animate={climbKeyframes}
        >
          <div className="flex flex-col items-center">
            {/* Head */}
            <div className="h-3.5 w-3.5 rounded-full bg-[#FFD400] shadow-[0_0_10px_2px_rgba(255,212,0,0.6)]" />
            {/* Body */}
            <div className="mt-0.5 h-6 w-2.5 rounded-full bg-[#FFD400] shadow-[0_0_10px_2px_rgba(255,212,0,0.5)]" />
          </div>
        </motion.div>

        {/* Faint dashed ascent trail */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <motion.path
            d={`M ${STEPS[0].x + 4} ${88 - STEPS[0].y} ${STEPS.map((s) => `L ${s.x + 4} ${88 - s.y}`).join(' ')}`}
            fill="none"
            stroke="#FFD400"
            strokeWidth="0.5"
            strokeDasharray="2 2"
            strokeOpacity="0.5"
            initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
            animate={reduce ? {} : { pathLength: [0, 1, 1], opacity: [0, 0.6, 0] }}
            transition={reduce ? {} : { duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
          />
        </svg>
      </div>
    </div>
  );
}
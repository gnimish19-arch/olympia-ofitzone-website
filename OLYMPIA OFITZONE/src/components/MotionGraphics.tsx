import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';

/**
 * Sleek top-of-dock scroll progress ribbon tracking page reading progress.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#C83226] via-[#C99252] to-[#8EA38B] rounded-full"
    />
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  formatCommas?: boolean;
  durationMs?: number;
  className?: string;
}

/**
 * Playful spring-eased count-up metric triggered once when scrolled into view.
 */
export function AnimatedCounter({
  target,
  suffix = '',
  formatCommas = false,
  durationMs = 1100,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const startVal = Math.max(0, Math.floor(target * 0.2));

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      setDisplayValue(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, durationMs]);

  const formatted = formatCommas
    ? displayValue.toLocaleString('en-IN')
    : String(displayValue);

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}

interface RotatingStampProps {
  text?: string;
  centerTop?: string;
  centerBottom?: string;
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Playful spinning circular editorial stamp emblem (CSS compositor spin + spring hover).
 */
export function RotatingStamp({
  text = 'EST. 2000 • LUCKNOW • LIVE HEALTHY • ',
  centerTop = '26',
  centerBottom = 'YRS',
  variant = 'dark',
  className = '',
}: RotatingStampProps) {
  const isDark = variant === 'dark';
  return (
    <motion.div
      aria-hidden="true"
      whileHover={{ scale: 1.09, rotate: 24 }}
      transition={{ type: 'spring', stiffness: 280, damping: 16 }}
      className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center select-none shadow-[0_14px_34px_rgba(0,0,0,0.28)] cursor-default ${
        isDark
          ? 'bg-[#181613] border border-[#3A332C] text-[#E5D8C5]'
          : 'bg-[#F7F3EC] border border-[#D8C9B2] text-[#171411]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full p-1 animate-spin-slow"
      >
        <defs>
          <path
            id={`stamp-circle-${centerTop}-${variant}`}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="2.3"
          className="font-mono uppercase"
        >
          <textPath href={`#stamp-circle-${centerTop}-${variant}`}>
            {text}
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-display text-lg sm:text-xl font-extrabold text-[#C83226]">
          {centerTop}
        </span>
        <span className="font-mono text-[9px] tracking-[0.2em] font-semibold opacity-75 mt-0.5">
          {centerBottom}
        </span>
      </div>
    </motion.div>
  );
}

/**
 * Playful warm, earthy ambient motion-graphics layer inside the Hero container:
 * GPU-composited drifting radial glows, rotating dotted orbits, heartbeat wave & dumbbell glyph.
 */
export function HeroMotionBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Floating warm ochre glow (top-left) */}
      <div
        style={{
          background:
            'radial-gradient(circle, rgba(201,146,82,0.28) 0%, rgba(201,146,82,0.08) 45%, transparent 72%)',
        }}
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full animate-float-gentle"
      />

      {/* Floating sage glow (top-right) */}
      <div
        style={{
          background:
            'radial-gradient(circle, rgba(142,163,139,0.32) 0%, rgba(142,163,139,0.1) 46%, transparent 72%)',
        }}
        className="absolute -top-20 -right-20 w-[440px] h-[440px] rounded-full animate-float-gentle-alt"
      />

      {/* Top-left playful orbiting barbell plate geometry */}
      <svg
        viewBox="0 0 180 180"
        className="hidden sm:block absolute top-8 left-6 lg:left-12 w-28 h-28 lg:w-36 lg:h-36 text-[#171411]/12 animate-spin-slow"
      >
        <circle
          cx="90"
          cy="90"
          r="76"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 7"
        />
        <circle
          cx="90"
          cy="90"
          r="50"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="90" cy="14" r="5" fill="#C83226" fillOpacity="0.65" />
        <circle cx="152" cy="130" r="4" fill="#8EA38B" fillOpacity="0.85" />
      </svg>

      {/* Top-right playful kinetic pulse + orbiting terracotta spark */}
      <svg
        viewBox="0 0 200 200"
        className="hidden sm:block absolute top-10 right-6 lg:right-14 w-28 h-28 lg:w-40 lg:h-40 text-[#171411]/12 animate-spin-slow-reverse"
      >
        <circle
          cx="100"
          cy="100"
          r="82"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 9"
        />
        <rect
          x="64"
          y="64"
          width="72"
          height="72"
          rx="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          transform="rotate(22 100 100)"
        />
        <circle cx="182" cy="100" r="5.5" fill="#C99252" fillOpacity="0.75" />
      </svg>

      {/* Floating playful heartbeat / energy wave ribbon on left mid */}
      <svg
        viewBox="0 0 140 44"
        className="hidden md:block absolute top-[235px] left-10 lg:left-24 w-24 lg:w-32 text-[#C83226]/45 animate-float-gentle"
      >
        <motion.path
          d="M 4 24 L 30 24 L 42 8 L 56 38 L 70 14 L 82 28 L 94 24 L 136 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* Floating playful dumbbell glyph on right mid */}
      <svg
        viewBox="0 0 88 52"
        className="hidden md:block absolute top-[225px] right-10 lg:right-24 w-16 lg:w-20 text-[#534A40]/38 animate-float-gentle-alt"
      >
        <rect x="10" y="12" width="8" height="28" rx="4" fill="currentColor" />
        <rect x="21" y="16" width="6" height="20" rx="3" fill="currentColor" />
        <rect x="27" y="23" width="34" height="6" rx="3" fill="currentColor" />
        <rect x="61" y="16" width="6" height="20" rx="3" fill="currentColor" />
        <rect x="70" y="12" width="8" height="28" rx="4" fill="#C83226" fillOpacity="0.65" />
      </svg>
    </div>
  );
}

/**
 * Hand-drawn style playful terracotta SVG underline swoosh under a highlighted word.
 */
export function PlayfulUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 18"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-3 sm:h-4 text-[#C83226]"
    >
      <motion.path
        d="M 4 12 C 58 3, 152 2, 216 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M 28 15 C 88 10, 148 9, 198 14"
        fill="none"
        stroke="#C99252"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.75 }}
        transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/**
 * Celebratory earthy confetti burst played when the enquiry form succeeds.
 */
const CONFETTI_PIECES = [
  { x: -64, y: -48, rotate: -40, color: '#C83226', size: 8 },
  { x: -34, y: -68, rotate: 28, color: '#C99252', size: 7 },
  { x: 4, y: -74, rotate: -18, color: '#8EA38B', size: 9 },
  { x: 42, y: -64, rotate: 45, color: '#E5D8C5', size: 7 },
  { x: 68, y: -40, rotate: -32, color: '#C83226', size: 8 },
  { x: 74, y: -6, rotate: 60, color: '#C99252', size: 6 },
  { x: -72, y: -12, rotate: -55, color: '#8EA38B', size: 7 },
  { x: 24, y: -42, rotate: 20, color: '#C83226', size: 6 },
];

export function EnquiryCelebrationBurst() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-6 top-6 w-0 h-0"
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <motion.span
          key={idx}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: piece.x,
            y: piece.y,
            scale: [0, 1.15, 0.9],
            rotate: piece.rotate,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 0.95,
            delay: idx * 0.03,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
          }}
          className="absolute block rounded-sm"
        />
      ))}
    </div>
  );
}

import { useRef } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BRAND_CONTACT, LUCKNOW_CENTERS } from '../data/ofitzone';
import { SafeImage } from './OlympiaLogo';
import {
  HeroMotionBackdrop,
  PlayfulUnderline,
  RotatingStamp,
} from './MotionGraphics';

interface HeroSectionProps {
  onEnquire: () => void;
  onExploreCenters: () => void;
}

const HEADLINE_WORDS = [
  { text: 'Train', highlight: false },
  { text: 'grounded.', highlight: false },
  { text: 'Grow', highlight: false },
  { text: 'stronger', highlight: true },
  { text: 'every', highlight: false },
  { text: 'day.', highlight: false },
];

export function HeroSection({
  onEnquire,
  onExploreCenters,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle Fitonist-inspired scroll parallax on the central showcase frame
  const mainFrameY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="pt-20 sm:pt-24 pb-8 px-3 sm:px-6 lg:px-10"
    >
      {/* Oversized rounded luminous warm hero container with ambient motion graphics */}
      <div className="hero-earth-gradient relative mx-auto max-w-[1360px] rounded-[2rem] sm:rounded-[2.75rem] lg:rounded-[3.25rem] overflow-hidden border border-[#E7DAC6] px-5 sm:px-10 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-0">
        <HeroMotionBackdrop />

        {/* Centered Editorial Proposition */}
        <div className="relative z-20 mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="text-xs sm:text-sm font-medium text-[#534A40] tracking-wide"
          >
            Lucknow&apos;s Largest Fitness Network · Est. {BRAND_CONTACT.foundedYear} · 18 Centers
          </motion.p>

          {/* Word-by-word spring-bouncing headline with playful hand-drawn underline */}
          <h1 className="mt-4 font-display font-bold text-[#171411] tracking-[-0.03em] leading-[1.06] text-[clamp(2.5rem,5.4vw,4.75rem)] [text-wrap:balance]">
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={`${word.text}-${idx}`}
                initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 20,
                  delay: 0.06 + idx * 0.055,
                }}
                className="inline-block mr-[0.24em] last:mr-0 relative"
              >
                {word.text}
                {word.highlight && <PlayfulUnderline />}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 mx-auto max-w-xl text-[15px] sm:text-lg text-[#453D34] leading-relaxed"
          >
            Built for Lucknow&apos;s students, athletes, lifters, and everyday movers.
            Step into warm, well-equipped neighborhood floors backed by 26 years of coaching.
          </motion.p>

          {/* Spring-loaded dual pill action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              onClick={onEnquire}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#171411] hover:bg-[#C83226] text-[#F7F3EC] text-sm sm:text-[15px] font-semibold px-7 py-3.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_28px_rgba(23,20,17,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171411] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E9DEC9]"
            >
              Enquire Now
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              onClick={onExploreCenters}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#171411]/35 hover:border-[#171411] bg-[#F7F3EC]/65 hover:bg-[#F7F3EC]/92 text-[#171411] text-sm sm:text-[15px] font-semibold px-7 py-3.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171411]"
            >
              <MapPin
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110"
                aria-hidden="true"
              />
              Explore Centers
            </motion.button>
          </motion.div>
        </div>

        {/* Clean Centered Focal Showcase Frame + Spinning Editorial Stamp */}
        <div className="relative z-10 mt-10 sm:mt-14 mx-auto max-w-[920px]">
          <div className="relative flex justify-center items-end">
            <motion.div
              style={{ y: mainFrameY }}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 190, damping: 24, delay: 0.26 }}
              className="relative w-full max-w-[860px] rounded-t-[2rem] sm:rounded-t-[2.5rem] bg-[#141210] p-2.5 sm:p-3.5 pb-0 border-x border-t border-white/15 shadow-[0_-12px_60px_rgba(23,20,17,0.22)]"
            >
              {/* Playful rotating editorial stamp perched on upper-right edge */}
              <div className="hidden sm:block absolute -top-11 -right-8 z-30">
                <RotatingStamp
                  text="EST. 2000 • LUCKNOW • 18 CENTERS • "
                  centerTop="26"
                  centerBottom="YEARS"
                  variant="dark"
                />
              </div>

              <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full rounded-t-[1.5rem] sm:rounded-t-[2rem] overflow-hidden">
                <SafeImage
                  src="./images/branches/tedhipuliya-0.jpg"
                  alt="Olympia Ofitzone Tedhipuliya training floor with warm wood columns and commercial strength machines"
                  loading="eager"
                  className="w-full h-full object-cover contrast-[1.03] saturate-[0.94]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0E0C]/95 via-[#0F0E0C]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
                  <div>
                    <p className="text-[11px] sm:text-xs font-medium text-[#E5D8C5]">
                      Live Healthy With Us · 5:30 AM – 10:00 PM
                    </p>
                    <p className="mt-1 font-display text-base sm:text-2xl font-bold text-[#F7F3EC] leading-snug">
                      Strength · Cardio · Functional Turf · Coaching
                    </p>
                  </div>
                  <p className="font-mono tabular-nums text-[11px] sm:text-xs text-[#D6C4AB] shrink-0">
                    HO: Ram Ram Bank, Aliganj
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Playful Kinetic Ticker of All 13 Real Lucknow Neighborhood Branches */}
      <div
        className="mx-auto max-w-[1360px] mt-8 overflow-hidden border-y border-[#24201C] py-4"
        aria-label="Olympia Ofitzone Lucknow centers ticker"
      >
        <div className="animate-marquee flex items-center gap-8 text-sm text-[#A59C90]">
          {[...LUCKNOW_CENTERS, ...LUCKNOW_CENTERS].map((center, idx) => (
            <a
              key={`${center.id}-${idx}`}
              href="#centers"
              className="group inline-flex items-center gap-8 whitespace-nowrap shrink-0 hover:text-[#F7F3EC] transition-colors"
            >
              <span className="font-display font-medium text-[#E7DFD2] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[#C99252]">
                {center.shortName}
              </span>
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 rounded-full bg-[#C83226]/70 group-hover:scale-150 transition-transform duration-200"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRAINING_PROGRAMS } from '../data/ofitzone';
import { SafeImage } from './OlympiaLogo';

interface ProgramsAndGoalsProps {
  onEnquireProgram: (programTitle: string) => void;
}

export function ProgramsAndGoals({
  onEnquireProgram,
}: ProgramsAndGoalsProps) {
  const [activeProgramId, setActiveProgramId] = useState(TRAINING_PROGRAMS[0].id);

  const activeProgram =
    TRAINING_PROGRAMS.find((p) => p.id === activeProgramId) ?? TRAINING_PROGRAMS[0];

  return (
    <section
      id="programs"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#0F0E0C] relative overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Fitonist stacked display headline + bouncy numbered program menu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs sm:text-sm font-medium text-[#C99252]">
              Training Menu Highlights
            </p>
            <h2 className="mt-3 font-display font-bold text-[#F7F3EC] tracking-[-0.03em] leading-[1.05] text-[clamp(2.1rem,3.8vw,3.5rem)] [text-wrap:balance]">
              Programs built for real progress.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#B9B0A4] leading-relaxed max-w-md">
              Whether you are lifting for your first semester, conditioning for athletic
              season, or building long-term strength, every center offers structured zones.
            </p>

            {/* Editorial numbered program switcher with spring-sliding active pill */}
            <div
              className="mt-8 space-y-1.5 border-y border-[#24201C] py-3"
              role="tablist"
              aria-label="Training programs"
            >
              {TRAINING_PROGRAMS.map((program) => {
                const isActive = program.id === activeProgram.id;
                return (
                  <button
                    key={program.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProgramId(program.id)}
                    className={`relative w-full text-left py-3.5 sm:py-4 px-3.5 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252] rounded-2xl ${
                      isActive
                        ? 'text-[#F7F3EC]'
                        : 'text-[#8F877C] hover:text-[#D6CEC2]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="program-active-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-2xl bg-[#1D1A16] border border-[#322C25]"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono tabular-nums text-xs transition-colors ${
                          isActive ? 'text-[#C83226] font-semibold' : 'text-[#6A6258]'
                        }`}
                      >
                        {program.number}.
                      </span>
                      <div className="min-w-0">
                        <span className="block font-display text-lg sm:text-xl font-semibold truncate">
                          {program.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#8A8175]">
                          {program.audience} · {program.duration}
                        </span>
                      </div>
                    </div>
                    <motion.span
                      animate={{
                        rotate: isActive ? 0 : -18,
                        scale: isActive ? 1.1 : 0.95,
                      }}
                      transition={{ type: 'spring', stiffness: 340, damping: 20 }}
                      className="relative z-10 shrink-0"
                    >
                      <ArrowUpRight
                        className={`w-4 h-4 ${
                          isActive ? 'text-[#C99252]' : 'text-[#5A534B]'
                        }`}
                        aria-hidden="true"
                      />
                    </motion.span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Fitonist dark rounded program card stage with playful SVG orbit accent */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#181613] border border-[#2D2823] p-4 sm:p-6 overflow-hidden">
              {/* Subtle kinetic motion-graphics rings tucked in bottom-right corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 180"
                className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 text-[#C99252]/12 animate-spin-slow"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="72"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="4 7"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle cx="90" cy="18" r="4.5" fill="#C83226" fillOpacity="0.6" />
              </svg>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProgram.id}
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10"
                >
                  <div className="relative aspect-[16/10] w-full rounded-[1.4rem] sm:rounded-[1.75rem] overflow-hidden">
                    <motion.div
                      initial={{ scale: 1.07 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full"
                    >
                      <SafeImage
                        src={activeProgram.image}
                        alt={`${activeProgram.title} at Olympia Ofitzone`}
                        className="w-full h-full object-cover contrast-[1.03] saturate-[0.95]"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0E0C]/85 via-[#0F0E0C]/20 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E5D8C5]">
                      <span>
                        {activeProgram.category} · {activeProgram.intensity}
                      </span>
                      <span className="font-mono tabular-nums">
                        {activeProgram.duration}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 px-1 sm:px-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F3EC]">
                      {activeProgram.title}
                    </h3>
                    <p className="mt-3 text-[15px] text-[#B9B0A4] leading-relaxed">
                      {activeProgram.summary}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#28231E] pt-5">
                      {activeProgram.focusPoints.map((point, idx) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 22,
                            delay: 0.08 + idx * 0.06,
                          }}
                          className="flex items-start gap-2.5 text-sm text-[#E5DDD0]"
                        >
                          <Check
                            className="w-4 h-4 text-[#8EA38B] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-[#28231E] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#8F877C]">
                        Available across Olympia Ofitzone Lucknow centers
                      </span>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.04, y: -1.5 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                        onClick={() => onEnquireProgram(activeProgram.title)}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] hover:bg-[#E5D8C5] text-[#171411] text-sm font-semibold px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Enquire about this program
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

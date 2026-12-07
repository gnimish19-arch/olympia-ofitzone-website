import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion, type PanInfo } from 'motion/react';
import {
  BRAND_CONTACT,
  CORE_LEADERSHIP,
  MEMBER_REVIEWS,
} from '../data/ofitzone';
import { cycleIndex } from '../utils/centers';
import { SafeImage } from './OlympiaLogo';
import { AnimatedCounter, RotatingStamp } from './MotionGraphics';

const MILESTONES = [
  {
    year: '2000',
    title: 'First Lucknow Health Club',
    detail:
      'Opened as a single neighborhood health and fitness centre built on community discipline and honest coaching.',
  },
  {
    year: '2012',
    title: 'City-Wide Expansion',
    detail:
      'Expanded across Aliganj, Indira Nagar, and Kapoorthala to bring reliable strength floors within reach of students and families.',
  },
  {
    year: '2020',
    title: 'City-Wide Club Presence',
    detail:
      'Became Lucknow’s largest homegrown gym and wellness network, mentoring generations of lifters and athletes.',
  },
  {
    year: 'Today',
    title: '25,000+ Members · 18 Centers',
    detail:
      'Serving over 25,000+ members across 18 centers in Lucknow with well-maintained equipment and certified coaches.',
  },
];

export function StoryAndReviews() {
  const [activeReviewIdx, setActiveReviewIdx] = useState(2);

  const handlePrev = () =>
    setActiveReviewIdx((prev) => cycleIndex(prev, -1, MEMBER_REVIEWS.length));
  const handleNext = () =>
    setActiveReviewIdx((prev) => cycleIndex(prev, 1, MEMBER_REVIEWS.length));

  const handleCardDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <>
      {/* SECTION 5: Our Story & Core Leadership — Dual Bento Cards with Animated Timeline & Counters */}
      <section
        id="story"
        className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#0F0E0C]"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs sm:text-sm font-medium text-[#C99252]">
              Our Story · Since {BRAND_CONTACT.foundedYear}
            </p>
            <h2 className="mt-3 font-display font-bold text-[#F7F3EC] tracking-[-0.03em] leading-[1.06] text-[clamp(2.1rem,3.8vw,3.5rem)] [text-wrap:balance]">
              Twenty-six years of transforming lives in Lucknow.
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Bento Card: Founder Portrait, Rotating Heritage Stamp & Animated Counters */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="lg:col-span-6 rounded-[2.25rem] bg-[#181613] border border-[#2D2823] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 relative">
                  <motion.div
                    whileHover={{ scale: 1.02, rotate: -1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    className="aspect-[3/4] w-full rounded-[1.5rem] overflow-hidden border border-[#2D2823] bg-[#12100E]"
                  >
                    <SafeImage
                      src="./images/story_1.jpg"
                      alt="Olympia Ofitzone Founder portrait in Lucknow"
                      className="w-full h-full object-cover object-top"
                    />
                  </motion.div>
                  <div className="hidden sm:block absolute -bottom-5 -right-5 z-10">
                    <RotatingStamp
                      text="LIVE HEALTHY • SINCE 2000 • LUCKNOW • "
                      centerTop="26+"
                      centerBottom="YRS"
                      variant="light"
                      className="!w-[88px] !h-[88px]"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7">
                  <p className="text-xs font-medium text-[#8EA38B]">
                    Rooted in Lucknow · Live Healthy With Us
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F7F3EC] leading-snug">
                    From one floor in 2000 to the city&apos;s largest club network.
                  </h3>
                  <p className="mt-3 text-[15px] text-[#B9B0A4] leading-relaxed">
                    Olympia Fitness Zone (OFITZONE) began its journey in 2000 as a
                    single health and fitness centre in Lucknow, India. Today, we are
                    proud to serve over 25,000+ members across 18 centers.
                  </p>
                  <p className="mt-3 text-[15px] text-[#B9B0A4] leading-relaxed">
                    Guided by our founding vision of transforming lives, we keep training
                    approachable, calm, and results-driven for every generation.
                  </p>
                </div>
              </div>

              {/* Quantitative proof strip with animated count-up metrics */}
              <div className="mt-8 pt-6 border-t border-[#28231E] grid grid-cols-3 gap-4">
                <div>
                  <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#F7F3EC]">
                    <AnimatedCounter target={2000} durationMs={900} />
                  </p>
                  <p className="mt-1 text-xs text-[#8F877C]">Year Founded</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#F7F3EC]">
                    <AnimatedCounter target={25} suffix="K+" durationMs={1000} />
                  </p>
                  <p className="mt-1 text-xs text-[#8F877C]">Members Served</p>
                </div>
                <div>
                  <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#F7F3EC]">
                    <AnimatedCounter target={18} durationMs={950} />
                  </p>
                  <p className="mt-1 text-xs text-[#8F877C]">Lucknow Centers</p>
                </div>
              </div>
            </motion.div>

            {/* Right Bento Card: Animated Heritage Timeline & Our Core Leadership */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.08 }}
              className="lg:col-span-6 rounded-[2.25rem] bg-[#181613] border border-[#2D2823] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#C99252]">
                  Heritage Timeline
                </p>
                <div className="relative mt-5 space-y-4 pl-5">
                  {/* Animated vertical progress rail */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-[5px] top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#C83226] via-[#C99252] to-[#8EA38B] rounded-full"
                  />

                  {MILESTONES.map((item, idx) => (
                    <motion.div
                      key={item.year}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 22,
                        delay: idx * 0.09,
                      }}
                      className="relative grid grid-cols-12 gap-3 pb-4 border-b border-[#25211C] last:border-none last:pb-0"
                    >
                      {/* Popping milestone dot */}
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 16,
                          delay: 0.12 + idx * 0.09,
                        }}
                        className="absolute -left-[20px] top-1.5 w-3 h-3 rounded-full bg-[#C83226] border-2 border-[#181613] shadow-[0_0_0_3px_rgba(200,50,38,0.2)]"
                      />
                      <span className="col-span-3 sm:col-span-2 font-mono tabular-nums text-sm font-semibold text-[#C99252]">
                        {item.year}
                      </span>
                      <div className="col-span-9 sm:col-span-10">
                        <h3 className="font-display text-base font-bold text-[#F7F3EC]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#A59C90] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Authentic Core Leadership from existing site /our-core */}
              <div className="mt-7 pt-6 border-t border-[#28231E]">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-xs font-medium text-[#8EA38B]">
                    Our Core Leadership Team
                  </p>
                  <span className="text-xs text-[#8A8175]">Lucknow Network</span>
                </div>
                <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2.5">
                  {CORE_LEADERSHIP.map((leader, idx) => (
                    <motion.div
                      key={leader.name}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      whileHover={{ x: 2 }}
                      className="py-1"
                    >
                      <p className="text-sm font-semibold text-[#EFE9DF] leading-tight">
                        {leader.name}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Playful Draggable Fanned Review Deck */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#0F0E0C] border-t border-[#1F1C18] overflow-hidden">
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center">
            <p className="text-xs sm:text-sm font-medium text-[#B9B0A4]">
              Member Voices · Lucknow Community
            </p>
            <h2 className="mt-3 font-display font-bold text-[#F7F3EC] tracking-[-0.03em] text-[clamp(2.1rem,3.8vw,3.5rem)]">
              What members are saying
            </h2>
            <p className="mt-2 text-xs text-[#8A8175]">
              Drag a card left or right, or tap the arrows to flip through stories
            </p>
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            {/* Previous Button (Desktop left) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.1, x: -2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              onClick={handlePrev}
              aria-label="Previous member review"
              className="hidden md:inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:border-[#C99252] hover:bg-white/5 text-[#F7F3EC] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252]"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Stacked Fanned Cards Container (Front card is playfully draggable!) */}
            <div
              className="relative w-full max-w-[460px] h-[360px] sm:h-[380px]"
              data-testid="review-deck"
            >
              {MEMBER_REVIEWS.map((review, index) => {
                const total = MEMBER_REVIEWS.length;
                let offset = (index - activeReviewIdx + total) % total;
                if (offset > Math.floor(total / 2)) offset -= total;

                const isFront = offset === 0;
                const rotateDeg =
                  offset === 0
                    ? 0
                    : offset === 1
                      ? 6
                      : offset === -1
                        ? -6
                        : offset > 0
                          ? 11
                          : -11;
                const translateX = offset * 20;
                const translateY = Math.abs(offset) * 9;
                const scale = isFront ? 1 : Math.abs(offset) === 1 ? 0.95 : 0.9;
                const zIndex = total - Math.abs(offset);
                const opacity = Math.abs(offset) > 2 ? 0 : 1;

                return (
                  <motion.article
                    key={review.id}
                    drag={isFront ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragEnd={isFront ? handleCardDragEnd : undefined}
                    whileDrag={{ scale: 1.03, rotate: 2, cursor: 'grabbing' }}
                    animate={{
                      rotate: rotateDeg,
                      x: translateX,
                      y: translateY,
                      scale,
                      opacity,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 280,
                      damping: 22,
                    }}
                    style={{
                      zIndex,
                      backgroundColor: review.cardBg,
                      color: review.textColor,
                    }}
                    className={`absolute inset-0 rounded-[2.25rem] p-7 sm:p-9 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.45)] select-none ${
                      isFront ? 'cursor-grab' : 'pointer-events-none'
                    }`}
                    aria-hidden={!isFront}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-bold leading-tight">
                            {review.name}
                          </h3>
                          <p
                            className="text-xs font-medium mt-0.5"
                            style={{ color: review.mutedColor }}
                          >
                            {review.handle} · {review.branch}
                          </p>
                        </div>
                        <span
                          className="font-mono tabular-nums text-xs"
                          style={{ color: review.mutedColor }}
                        >
                          {index + 1} / {total}
                        </span>
                      </div>

                      <div
                        className="mt-5 flex items-center gap-1"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <motion.span
                            key={starIdx}
                            animate={
                              isFront
                                ? { scale: [0.85, 1.15, 1], rotate: [0, -8, 0] }
                                : { scale: 1 }
                            }
                            transition={{
                              duration: 0.4,
                              delay: starIdx * 0.05,
                            }}
                          >
                            <Star
                              className="w-4 h-4 fill-current"
                              aria-hidden="true"
                            />
                          </motion.span>
                        ))}
                      </div>

                      <p className="mt-5 text-[15px] sm:text-base leading-relaxed font-medium">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div
                      className="flex items-center justify-between text-xs pt-4 border-t border-current/15"
                      style={{ color: review.mutedColor }}
                    >
                      <span>{review.role}</span>
                      <span className="font-mono tabular-nums">{review.date}</span>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Next Button (Desktop right) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.1, x: 2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              onClick={handleNext}
              aria-label="Next member review"
              className="hidden md:inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:border-[#C99252] hover:bg-white/5 text-[#F7F3EC] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252]"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-4 mt-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={handlePrev}
                aria-label="Previous member review"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-[#F7F3EC] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <span className="font-mono tabular-nums text-xs text-[#B9B0A4]">
                {activeReviewIdx + 1} / {MEMBER_REVIEWS.length}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                aria-label="Next member review"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-[#F7F3EC] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

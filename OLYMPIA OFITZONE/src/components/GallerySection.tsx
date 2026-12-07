import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/ofitzone';
import { cycleIndex } from '../utils/centers';
import { SafeImage } from './OlympiaLogo';

const GALLERY_CATEGORIES: Array<'All Spaces' | GalleryItem['category']> = [
  'All Spaces',
  'Training Floors',
  'Strength & Iron',
  'Cardio & Turf',
  'Club Receptions',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>('All Spaces');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All Spaces'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : cycleIndex(prev, 1, filteredItems.length)
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : cycleIndex(prev, -1, filteredItems.length)
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="px-3 sm:px-6 lg:px-10 py-6 bg-[#0F0E0C]"
    >
      {/* Dramatic Light Contrast Band echoing Fitonist's white rotating-cards showcase */}
      <div className="relative overflow-hidden mx-auto max-w-[1360px] rounded-[2rem] sm:rounded-[3rem] bg-[#F4EFE6] text-[#171411] px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
        {/* Playful warm animated geometric wave accent in top-right background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 120"
          className="pointer-events-none hidden lg:block absolute top-8 right-10 w-52 h-24 text-[#C99252]/25 animate-float-gentle"
        >
          <motion.path
            d="M 10 60 Q 45 18, 80 60 T 150 60 T 225 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.3 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <circle cx="225" cy="60" r="4.5" fill="#C83226" fillOpacity="0.6" />
        </svg>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-[#7A6B5B]">
              Real Spaces Across Lucknow
            </p>
            <h2 className="mt-3 font-display font-bold text-[#171411] tracking-[-0.03em] leading-[1.05] text-[clamp(2.1rem,3.8vw,3.5rem)] [text-wrap:balance]">
              Inside Olympia Ofitzone.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#534A40] leading-relaxed">
              Every photograph below is captured inside our actual Lucknow training
              floors—warm wood finishes, commercial strength rigs, and calm spaces you
              will look forward to visiting every morning.
            </p>
          </div>

          {/* Interactive segmented filter bar with spring-sliding active pill */}
          <div
            className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#E7DEC9]/75 border border-[#DDD1BC]"
            role="tablist"
            aria-label="Filter gallery by space type"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171411] ${
                    active ? 'text-[#F7F3EC]' : 'text-[#534A40] hover:text-[#171411]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#171411] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fitonist-inspired playfully tilted editorial gallery cards with lively spring hover */}
        <motion.div
          layout
          className="relative z-10 mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const restRotate =
                idx % 4 === 0
                  ? -1.8
                  : idx % 4 === 1
                    ? 1.5
                    : idx % 4 === 2
                      ? -1.2
                      : 1.9;
              const restY = idx % 4 === 1 || idx % 4 === 3 ? 12 : 0;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.94, rotate: restRotate * 1.4 }}
                  whileInView={{ opacity: 1, y: restY, scale: 1, rotate: restRotate }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{
                    rotate: 0,
                    y: restY - 10,
                    scale: 1.03,
                    zIndex: 20,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 290,
                    damping: 20,
                    delay: (idx % 4) * 0.04,
                  }}
                  className="group relative rounded-[1.75rem] bg-[#FAF6EF] border border-[#E2D8C7] p-3 shadow-[0_10px_28px_rgba(23,20,17,0.06)] hover:shadow-[0_22px_45px_rgba(23,20,17,0.14)]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect photo: ${item.title} at ${item.branch}`}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83226] rounded-[1.35rem]"
                  >
                    <div className="relative aspect-[4/3] w-full rounded-[1.25rem] overflow-hidden bg-[#E5D8C5]">
                      <SafeImage
                        src={item.image}
                        alt={`${item.title} — ${item.branch}`}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-[#171411]/0 group-hover:bg-[#171411]/25 transition-colors duration-200 flex items-center justify-center">
                        <span className="opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F7F3EC] text-[#171411] shadow-lg">
                          <Expand className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-3.5 px-1.5 pb-1">
                      <p className="text-xs text-[#7A6B5B]">
                        {item.branch} · {item.category}
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-[#171411] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#534A40] leading-relaxed line-clamp-2">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F0E0C]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[2rem] bg-[#181613] border border-[#2D2823] overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#2D2823]">
                <div>
                  <p className="text-xs text-[#B9B0A4]">
                    {activeLightboxItem.branch} · {activeLightboxItem.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#F7F3EC]">
                    {activeLightboxItem.title}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo lightbox"
                  className="w-10 h-10 rounded-full bg-[#26221D] hover:bg-[#342E27] text-[#F7F3EC] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="relative bg-[#0F0E0C] aspect-[16/10] max-h-[65vh] w-full flex items-center justify-center overflow-hidden">
                <SafeImage
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="px-5 sm:px-7 py-4 flex items-center justify-between gap-4 border-t border-[#2D2823]">
                <p className="text-sm text-[#C7BFB3]">
                  {activeLightboxItem.caption}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        cycleIndex(lightboxIndex, -1, filteredItems.length)
                      )
                    }
                    className="w-10 h-10 rounded-full border border-[#3A332C] hover:bg-[#26221D] text-[#F7F3EC] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>
                  <span className="font-mono tabular-nums text-xs text-[#B9B0A4] px-1">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex(
                        cycleIndex(lightboxIndex, 1, filteredItems.length)
                      )
                    }
                    className="w-10 h-10 rounded-full border border-[#3A332C] hover:bg-[#26221D] text-[#F7F3EC] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

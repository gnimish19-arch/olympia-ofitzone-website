import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OlympiaLogo } from './OlympiaLogo';
import { ScrollProgressBar } from './MotionGraphics';

interface HeaderDockProps {
  onEnquire: () => void;
}

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Story', href: '#story' },
  { label: 'Centers', href: '#centers' },
  { label: 'Contact', href: '#contact' },
];

export function HeaderDock({ onEnquire }: HeaderDockProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className={`pointer-events-auto relative overflow-hidden w-full max-w-[1040px] transition-all duration-300 ease-out rounded-b-[1.75rem] md:rounded-b-[2.5rem] border-x border-b ${
          scrolled
            ? 'bg-[#181613]/92 backdrop-blur-xl border-[#332D27] shadow-[0_18px_50px_rgba(0,0,0,0.55)]'
            : 'bg-[#1E1B18]/95 backdrop-blur-md border-[#2D2823]'
        }`}
      >
        <div className="flex items-center justify-between gap-6 md:gap-8 px-4 sm:px-7 py-3 md:py-3.5">
          {/* Zone 1: Brand mark with subtle playful spring hover */}
          <motion.a
            href="#top"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252] rounded-xl"
            aria-label="Olympia Ofitzone Home"
          >
            <OlympiaLogo size="sm" showWordmark />
          </motion.a>

          {/* Zone 2: Clean single-line nav links with spring sliding hover highlight */}
          <nav
            className="hidden md:flex items-center gap-2"
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_LINKS.map((link) => {
              const isHovered = hoveredHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onFocus={() => setHoveredHref(link.href)}
                  className="relative text-sm font-medium text-[#D6CEC2] hover:text-[#F7F3EC] transition-colors duration-200 whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252]"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="dock-nav-hover"
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.08]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Playful spring Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              onClick={() => {
                setMobileOpen(false);
                onEnquire();
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#C83226] hover:bg-[#AD281D] text-[#F7F3EC] text-xs md:text-sm font-semibold px-5 py-2.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_20px_rgba(200,50,38,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EC]"
            >
              Enquire Now
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#27231E] text-[#F7F3EC] hover:bg-[#322D27] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile slide-down menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-t border-[#2D2823] px-5 pt-3 pb-5 overflow-hidden"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center min-h-[44px] text-base font-medium text-[#E5DDD0] hover:text-[#F7F3EC] px-2 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onEnquire();
                  }}
                  className="mt-3 w-full min-h-[46px] rounded-full bg-[#C83226] hover:bg-[#AD281D] text-[#F7F3EC] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Enquire Now
                </motion.button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sleek scroll progress ribbon nestled along the bottom border of the dock */}
        <div className="px-6 sm:px-10">
          <ScrollProgressBar />
        </div>
      </motion.div>
    </header>
  );
}

import { useMemo, useState } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LUCKNOW_CENTERS,
  type GymCenter,
  type LucknowZone,
} from '../data/ofitzone';
import { filterCenters, getZoneCounts } from '../utils/centers';
import { SafeImage } from './OlympiaLogo';

interface CentersMapAndPlansProps {
  selectedCenterId: string;
  onSelectCenter: (centerId: string) => void;
  onEnquireAtCenter: (centerId: string) => void;
}

const ZONES: LucknowZone[] = [
  'All',
  'Aliganj & Central',
  'Jankipuram & North',
  'Indira Nagar & East',
  'Sitapur Rd & IIM',
];

export function CentersMapAndPlans({
  selectedCenterId,
  onSelectCenter,
  onEnquireAtCenter,
}: CentersMapAndPlansProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeZone, setActiveZone] = useState<LucknowZone>('All');

  const zoneCounts = useMemo(() => getZoneCounts(LUCKNOW_CENTERS), []);
  const filteredCenters = useMemo(
    () => filterCenters(LUCKNOW_CENTERS, searchQuery, activeZone),
    [searchQuery, activeZone]
  );

  const activeCenter: GymCenter =
    filteredCenters.find((c) => c.id === selectedCenterId) ??
    filteredCenters[0] ??
    LUCKNOW_CENTERS[0];

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeCenter.mapsQuery
  )}`;
  const whatsappHref = `https://wa.me/919307413571?text=${encodeURIComponent(
    `Hi Olympia Ofitzone, I would like to enquire about membership at the ${activeCenter.name} center.`
  )}`;

  return (
    <section
      id="centers"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[#0F0E0C] border-t border-[#1F1C18]"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#C99252]">
              18-Center Lucknow Network · 13 Listed Branches
            </p>
            <h2 className="mt-3 font-display font-bold text-[#F7F3EC] tracking-[-0.03em] leading-[1.05] text-[clamp(2.1rem,3.8vw,3.5rem)] [text-wrap:balance]">
              Find your nearest Olympia Ofitzone.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#B9B0A4] leading-relaxed">
              Explore our listed Lucknow centers on the map below—inspect real gym
              photos, addresses, direct branch numbers, and Google Maps directions.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-[340px]">
            <label htmlFor="center-search" className="sr-only">
              Search Lucknow centers by locality or pincode
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#8A8175] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="center-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Aliganj, Indira Nagar, BBD..."
                className="w-full rounded-full bg-[#181613] border border-[#2D2823] focus:border-[#C99252] text-sm text-[#F7F3EC] placeholder:text-[#7E766B] pl-11 pr-4 py-3 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Zone Filter Tabs with spring-sliding active background */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter centers by Lucknow zone"
        >
          {ZONES.map((zone) => {
            const isSelected = activeZone === zone;
            return (
              <button
                key={zone}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveZone(zone)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252] ${
                  isSelected
                    ? 'text-[#171411] border-transparent'
                    : 'bg-[#181613] text-[#B9B0A4] border-[#2D2823] hover:text-[#F7F3EC] hover:border-[#463F37]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="zone-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#F7F3EC]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  {zone}{' '}
                  <span className="font-mono tabular-nums opacity-70">
                    ({zoneCounts[zone]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Map + Active Center Inspector Split */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Stylized Interactive Lucknow Network Map with animated river & radar pulse */}
          <div className="lg:col-span-7 rounded-[2.25rem] bg-[#161411] border border-[#2D2823] p-5 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#25211C]">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#F7F3EC]">
                  Lucknow Club Network Map
                </h3>
                <p className="text-xs text-[#8F877C] mt-0.5">
                  Click any neighborhood marker to inspect its floor &amp; contact details
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs text-[#C99252] shrink-0">
                {filteredCenters.length} shown
              </span>
            </div>

            {/* Interactive Geo-Canvas */}
            <div
              className="relative mt-5 aspect-[4/3] sm:aspect-[16/11] w-full rounded-[1.5rem] bg-[#110F0D] border border-[#26221D] overflow-hidden"
              data-testid="lucknow-map"
            >
              {/* Architectural Lucknow Roads & Flowing Gomti River SVG */}
              <svg
                viewBox="0 0 100 72"
                className="w-full h-full object-cover"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="lucknow-grid"
                    width="10"
                    height="10"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="#1E1B17"
                      strokeWidth="0.35"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="72" fill="url(#lucknow-grid)" />

                {/* Gomti River gentle natural curve with flowing current dashes */}
                <path
                  d="M 2 52 C 18 54, 28 60, 44 63 C 58 65, 70 59, 82 67 C 90 71, 96 70, 100 68"
                  fill="none"
                  stroke="#283536"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 2 52 C 18 54, 28 60, 44 63 C 58 65, 70 59, 82 67 C 90 71, 96 70, 100 68"
                  fill="none"
                  stroke="#4B6B6E"
                  strokeWidth="0.75"
                  strokeDasharray="1.8 2.2"
                  className="animate-river-flow"
                />

                {/* Major Corridors: Sitapur Rd, Ring Rd, Faizabad Rd, Kursi Rd */}
                <path
                  d="M 14 14 L 35 34 L 46 65"
                  fill="none"
                  stroke="#2D2721"
                  strokeWidth="1.2"
                />
                <path
                  d="M 22 44 C 38 35, 56 32, 74 44 C 82 49, 86 56, 86 68"
                  fill="none"
                  stroke="#332C25"
                  strokeWidth="1.1"
                />
                <path
                  d="M 48 56 L 74 46 L 95 36"
                  fill="none"
                  stroke="#2D2721"
                  strokeWidth="1.2"
                />
                <path
                  d="M 50 40 L 60 12"
                  fill="none"
                  stroke="#2A241E"
                  strokeWidth="0.9"
                />

                {/* Subtle geographic corridor labels */}
                <text
                  x="4"
                  y="10"
                  fill="#5C554C"
                  fontSize="2.2"
                  fontFamily="sans-serif"
                >
                  Sitapur Rd / IIM
                </text>
                <text
                  x="44"
                  y="9"
                  fill="#5C554C"
                  fontSize="2.2"
                  fontFamily="sans-serif"
                >
                  Jankipuram North
                </text>
                <text
                  x="77"
                  y="22"
                  fill="#5C554C"
                  fontSize="2.2"
                  fontFamily="sans-serif"
                >
                  Faizabad Rd
                </text>
                <text
                  x="6"
                  y="67"
                  fill="#486062"
                  fontSize="2.2"
                  fontFamily="sans-serif"
                >
                  Gomti River
                </text>
              </svg>

              {/* Interactive HTML Pin Buttons with playful sonar pulse on active center */}
              {LUCKNOW_CENTERS.map((center) => {
                const isVisible = filteredCenters.some((c) => c.id === center.id);
                const isActive = activeCenter.id === center.id;
                const labelBelow =
                  center.id === 'madiyaon' ||
                  center.id === 'tiwari-chouraha' ||
                  center.id === 'kapoorthala' ||
                  center.id === 'malhaur' ||
                  center.id === 'faizullaganj';
                const alignRight = center.mapX > 80;
                const alignLeft = center.mapX < 20;
                const horizontalAlignClass = alignRight
                  ? 'right-0'
                  : alignLeft
                    ? 'left-0'
                    : 'left-1/2 -translate-x-1/2';
                return (
                  <motion.button
                    key={center.id}
                    type="button"
                    whileHover={{ scale: isActive ? 1.16 : 1.2 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                    onClick={() => onSelectCenter(center.id)}
                    aria-label={`Select ${center.name} center`}
                    aria-pressed={isActive}
                    style={{
                      left: `${center.mapX}%`,
                      top: `${center.mapY}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 p-1.5 sm:p-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EC] rounded-full ${
                      isActive ? 'z-30' : 'z-10 hover:z-20'
                    } ${isVisible ? 'opacity-100' : 'opacity-25'}`}
                  >
                    {/* Playful radar pulse ring on active pin */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1.5 sm:inset-0 rounded-full border-2 border-[#C83226] animate-radar-pulse"
                      />
                    )}

                    <span
                      className={`relative flex items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? 'w-7 h-7 bg-[#C83226] border-[#F7F3EC] text-[#F7F3EC] shadow-[0_0_0_5px_rgba(200,50,38,0.24)]'
                          : center.isHeadOffice
                            ? 'w-4 h-4 sm:w-5 sm:h-5 bg-[#C83226] border-[#F7F3EC]/80 text-[#F7F3EC]'
                            : 'w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#E5D8C5] border-[#0F0E0C] hover:bg-[#C99252]'
                      }`}
                    >
                      {isActive && (
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                    <span
                      className={`pointer-events-none absolute whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] sm:text-[11px] font-medium transition-opacity duration-150 ${horizontalAlignClass} ${
                        labelBelow ? 'top-full mt-1 sm:mt-1.5' : 'bottom-full mb-1 sm:mb-1.5'
                      } ${
                        isActive
                          ? 'block bg-[#F7F3EC] text-[#171411] opacity-100 shadow-md'
                          : 'hidden sm:block bg-[#181613]/95 text-[#E5DDD0] border border-[#2D2823] opacity-90 group-hover:opacity-100'
                      }`}
                    >
                      {center.shortName}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Quick Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8F877C]">
              <span>
                Head Office: Ram Ram Bank, Aliganj · 13 listed Lucknow branches plotted
              </span>
              <span className="font-mono tabular-nums text-[#C99252]">
                Lucknow, UP · 18-Center Network
              </span>
            </div>
          </div>

          {/* Right: Active Center Inspector Card with spring transitions */}
          <div className="lg:col-span-5 rounded-[2.25rem] bg-[#181613] border border-[#2D2823] p-5 sm:p-7 flex flex-col justify-between overflow-hidden">
            {filteredCenters.length === 0 ? (
              <div className="my-auto py-12 text-center">
                <p className="font-display text-xl font-bold text-[#F7F3EC]">
                  No centers match &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-2 text-sm text-[#B9B0A4]">
                  Try searching a nearby locality like Aliganj, Indira Nagar, BBD, or
                  Jankipuram.
                </p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveZone('All');
                  }}
                  className="mt-5 rounded-full bg-[#F7F3EC] text-[#171411] text-xs font-semibold px-5 py-2.5 cursor-pointer"
                >
                  Reset search
                </motion.button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCenter.id}
                  initial={{ opacity: 0, y: 10, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full rounded-[1.4rem] overflow-hidden bg-[#12100E]">
                      <motion.div
                        initial={{ scale: 1.06 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full"
                      >
                        <SafeImage
                          src={activeCenter.image}
                          alt={`${activeCenter.name} gym interior in Lucknow`}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0E0C]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#E5D8C5]">
                        <span>{activeCenter.zone}</span>
                        {activeCenter.isHeadOffice && (
                          <span className="font-semibold text-[#F7F3EC]">
                            Head Office
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <h3 className="font-display text-2xl font-bold text-[#F7F3EC]">
                        {activeCenter.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#B9B0A4] leading-relaxed flex items-start gap-2">
                        <MapPin
                          className="w-4 h-4 text-[#C99252] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{activeCenter.address}</span>
                      </p>

                      <div className="mt-4 space-y-2 text-sm text-[#E5DDD0] border-t border-[#28231E] pt-4">
                        <p className="flex items-center gap-2.5 font-mono tabular-nums text-xs sm:text-sm">
                          <Phone
                            className="w-4 h-4 text-[#8EA38B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            {activeCenter.phone} · HO: {activeCenter.secondaryPhone}
                          </span>
                        </p>
                        <p className="flex items-center gap-2.5 text-xs sm:text-sm text-[#B9B0A4]">
                          <Clock
                            className="w-4 h-4 text-[#8EA38B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>Mon–Sat: {activeCenter.hours}</span>
                        </p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-[#28231E]">
                        <p className="text-xs text-[#8A8175]">
                          {activeCenter.highlights.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.025, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                      onClick={() => onEnquireAtCenter(activeCenter.id)}
                      className="w-full rounded-full bg-[#C83226] hover:bg-[#AD281D] text-[#F7F3EC] text-sm font-semibold py-3.5 px-5 transition-colors cursor-pointer"
                    >
                      Enquire at {activeCenter.shortName}
                    </motion.button>
                    <div className="grid grid-cols-2 gap-2.5">
                      <motion.a
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.97 }}
                        href={mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#332D27] hover:border-[#C99252] text-[#E5DDD0] hover:text-[#F7F3EC] text-xs font-semibold py-2.5 px-3 transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        Google Maps
                      </motion.a>
                      <motion.a
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.97 }}
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#332D27] hover:border-[#8EA38B] text-[#E5DDD0] hover:text-[#F7F3EC] text-xs font-semibold py-2.5 px-3 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        WhatsApp
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Complete 13-Center Quick Switcher Directory with playful hover spring */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {filteredCenters.map((center) => {
            const isActive = activeCenter.id === center.id;
            return (
              <motion.button
                key={center.id}
                type="button"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                onClick={() => onSelectCenter(center.id)}
                className={`text-left rounded-2xl p-3.5 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99252] ${
                  isActive
                    ? 'bg-[#24201B] border-[#C99252] text-[#F7F3EC] shadow-[0_8px_24px_rgba(201,146,82,0.12)]'
                    : 'bg-[#151310] border-[#25211C] text-[#B9B0A4] hover:border-[#3D362E] hover:text-[#F7F3EC]'
                }`}
              >
                <p className="font-display text-sm font-bold truncate">
                  {center.shortName}
                </p>
                <p className="mt-1 font-mono tabular-nums text-[11px] text-[#8A8175] truncate">
                  {center.phone}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

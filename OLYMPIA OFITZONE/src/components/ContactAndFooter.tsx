import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_CONTACT, LUCKNOW_CENTERS } from '../data/ofitzone';
import {
  validateTrialBooking,
  type TrialBookingForm,
} from '../utils/centers';
import { OlympiaLogo } from './OlympiaLogo';
import { EnquiryCelebrationBurst } from './MotionGraphics';

interface ContactAndFooterProps {
  selectedCenterId: string;
  prefilledGoal: string;
}

const INTEREST_OPTIONS = [
  'Strength & Hypertrophy',
  'Athletic & Functional Turf',
  'Fat Loss & Body Recomposition',
  '1-on-1 Personal Coaching',
  'General Membership Enquiry',
  'Student Membership Enquiry',
  'Branch Timings & Facilities',
];

const TIME_SLOTS = [
  'Morning (5:30 AM – 9:30 AM)',
  'Midday (10:00 AM – 4:00 PM)',
  'Evening (4:30 PM – 9:30 PM)',
];

export function ContactAndFooter({
  selectedCenterId,
  prefilledGoal,
}: ContactAndFooterProps) {
  const [form, setForm] = useState<TrialBookingForm>({
    fullName: '',
    phone: '',
    centerId: selectedCenterId || LUCKNOW_CENTERS[0].id,
    goal: prefilledGoal || INTEREST_OPTIONS[0],
    preferredTime: TIME_SLOTS[0],
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof TrialBookingForm, string>>
  >({});
  const [submittedCenter, setSubmittedCenter] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCenterId) {
      setForm((prev) => ({ ...prev, centerId: selectedCenterId }));
    }
  }, [selectedCenterId]);

  useEffect(() => {
    if (prefilledGoal) {
      setForm((prev) => ({ ...prev, goal: prefilledGoal }));
    }
  }, [prefilledGoal]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateTrialBooking(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const chosen =
      LUCKNOW_CENTERS.find((c) => c.id === form.centerId) ?? LUCKNOW_CENTERS[0];
    setSubmittedCenter(chosen.name);
  };

  const chosenBranch =
    LUCKNOW_CENTERS.find((c) => c.id === form.centerId) ?? LUCKNOW_CENTERS[0];

  return (
    <>
      {/* SECTION 8: Final Warm CTA Card + Validated Contact & Enquiry Form with Playful Motion */}
      <section
        id="contact"
        className="py-12 sm:py-16 px-3 sm:px-6 lg:px-10 bg-[#0F0E0C]"
      >
        <div className="cta-earth-gradient relative overflow-hidden mx-auto max-w-[1360px] rounded-[2rem] sm:rounded-[3rem] px-5 sm:px-10 lg:px-14 py-14 sm:py-20 text-[#171411] border border-[#E6D9C4]">
          {/* Playful warm ambient floating ring in bottom-left backdrop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none hidden lg:block absolute -bottom-20 -left-16 w-56 h-56 text-[#171411]/10 animate-spin-slow"
          >
            <circle
              cx="110"
              cy="110"
              r="92"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="5 8"
            />
            <circle
              cx="110"
              cy="110"
              r="62"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="110" cy="18" r="5" fill="#C83226" fillOpacity="0.6" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Copy & Direct Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-medium text-[#6B5D4D]">
                Contact Us · Membership &amp; Training Enquiry
              </p>
              <h2 className="mt-3 font-display font-bold text-[#171411] tracking-[-0.03em] leading-[1.04] text-[clamp(2.1rem,4vw,3.6rem)] [text-wrap:balance]">
                Get in touch with us.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#4B4237] leading-relaxed">
                Have questions about timings, coaching, or joining one of our 18
                Lucknow centers? Send an enquiry and our front desk will connect with
                you directly.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#171411]/12 pt-6 text-sm text-[#2E2822]">
                <a
                  href={BRAND_CONTACT.primaryPhoneHref}
                  className="group flex items-center gap-3 hover:text-[#C83226] transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0 transition-transform group-hover:rotate-12" aria-hidden="true" />
                  <span>{BRAND_CONTACT.primaryPhone} (Head Office)</span>
                </a>
                <a
                  href={BRAND_CONTACT.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 hover:text-[#C83226] transition-colors font-medium"
                >
                  <Instagram className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" aria-hidden="true" />
                  <span>{BRAND_CONTACT.instagramHandle}</span>
                </a>
                <a
                  href={BRAND_CONTACT.emailHref}
                  className="group flex items-center gap-3 hover:text-[#C83226] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
                <p className="flex items-start gap-3 text-[#4B4237]">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BRAND_CONTACT.hoAddress}</span>
                </p>
              </div>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] bg-[#181613] text-[#F7F3EC] p-6 sm:p-9 border border-[#2D2823] shadow-[0_24px_60px_rgba(23,20,17,0.18)]">
                <AnimatePresence mode="wait">
                  {submittedCenter ? (
                    <motion.div
                      key="confirmation"
                      initial={{ opacity: 0, scale: 0.97, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="relative py-6"
                      data-testid="booking-confirmation"
                    >
                      <EnquiryCelebrationBurst />
                      <motion.div
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#8EA38B]/20 text-[#8EA38B]"
                      >
                        <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      </motion.div>
                      <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#F7F3EC]">
                        Your enquiry has been received.
                      </h3>
                      <p className="mt-3 text-[15px] text-[#B9B0A4] leading-relaxed">
                        Thank you, <span className="text-[#F7F3EC] font-semibold">{form.fullName}</span>.
                        Our team at <span className="text-[#F7F3EC] font-semibold">{submittedCenter}</span>{' '}
                        will reach out shortly regarding <span className="text-[#E5D8C5]">{form.goal}</span>{' '}
                        ({form.preferredTime}).
                      </p>
                      <div className="mt-6 rounded-2xl bg-[#110F0D] border border-[#2B2620] p-4 text-sm text-[#D6CEC2] space-y-1.5">
                        <p className="font-semibold text-[#F7F3EC]">{chosenBranch.name}</p>
                        <p className="text-xs text-[#B9B0A4]">{chosenBranch.address}</p>
                        <p className="font-mono tabular-nums text-xs text-[#C99252]">
                          Branch Contact: {chosenBranch.phone}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <motion.a
                          whileHover={{ scale: 1.04, y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          href={`https://wa.me/919307413571?text=${encodeURIComponent(
                            `Hi Olympia Ofitzone! I am ${form.fullName} enquiring about ${form.goal} at ${chosenBranch.name} (${form.preferredTime}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#C83226] hover:bg-[#AD281D] text-[#F7F3EC] text-sm font-semibold px-6 py-3 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          Continue on WhatsApp
                        </motion.a>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => {
                            setSubmittedCenter(null);
                            setForm((prev) => ({ ...prev, fullName: '', phone: '' }));
                          }}
                          className="rounded-full border border-[#3A332C] hover:border-[#C99252] text-[#E5DDD0] text-sm font-medium px-5 py-3 transition-colors cursor-pointer"
                        >
                          Send another enquiry
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#28231E] pb-4">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F7F3EC]">
                          Send an Enquiry
                        </h3>
                        <span className="text-xs text-[#8F877C]">Quick callback</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="trial-name"
                            className="block text-xs font-medium text-[#D6CEC2] mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="trial-name"
                            type="text"
                            value={form.fullName}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, fullName: e.target.value }));
                              if (errors.fullName) {
                                setErrors((prev) => ({ ...prev, fullName: undefined }));
                              }
                            }}
                            placeholder="e.g. Aarav Verma"
                            className={`w-full rounded-xl bg-[#110F0D] border px-4 py-3 text-sm text-[#F7F3EC] placeholder:text-[#6E675E] focus:outline-none transition-colors ${
                              errors.fullName
                                ? 'border-[#C83226]'
                                : 'border-[#2D2823] focus:border-[#C99252]'
                            }`}
                          />
                          {errors.fullName && (
                            <p
                              role="alert"
                              className="mt-1.5 text-xs text-[#E86D62]"
                            >
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="trial-phone"
                            className="block text-xs font-medium text-[#D6CEC2] mb-1.5"
                          >
                            Mobile Number (India)
                          </label>
                          <input
                            id="trial-phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, phone: e.target.value }));
                              if (errors.phone) {
                                setErrors((prev) => ({ ...prev, phone: undefined }));
                              }
                            }}
                            placeholder="+91 98XXX XXXXX"
                            className={`w-full rounded-xl bg-[#110F0D] border px-4 py-3 text-sm text-[#F7F3EC] placeholder:text-[#6E675E] font-mono focus:outline-none transition-colors ${
                              errors.phone
                                ? 'border-[#C83226]'
                                : 'border-[#2D2823] focus:border-[#C99252]'
                            }`}
                          />
                          {errors.phone && (
                            <p
                              role="alert"
                              className="mt-1.5 text-xs text-[#E86D62]"
                            >
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="trial-center"
                            className="block text-xs font-medium text-[#D6CEC2] mb-1.5"
                          >
                            Preferred Lucknow Center
                          </label>
                          <select
                            id="trial-center"
                            value={form.centerId}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, centerId: e.target.value }))
                            }
                            className="w-full rounded-xl bg-[#110F0D] border border-[#2D2823] focus:border-[#C99252] px-4 py-3 text-sm text-[#F7F3EC] focus:outline-none transition-colors"
                          >
                            {LUCKNOW_CENTERS.map((center) => (
                              <option key={center.id} value={center.id}>
                                {center.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-goal"
                            className="block text-xs font-medium text-[#D6CEC2] mb-1.5"
                          >
                            Enquiry Topic
                          </label>
                          <select
                            id="enquiry-goal"
                            value={form.goal}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, goal: e.target.value }))
                            }
                            className="w-full rounded-xl bg-[#110F0D] border border-[#2D2823] focus:border-[#C99252] px-4 py-3 text-sm text-[#F7F3EC] focus:outline-none transition-colors"
                          >
                            {INTEREST_OPTIONS.map((goal) => (
                              <option key={goal} value={goal}>
                                {goal}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-medium text-[#D6CEC2] mb-2">
                          Preferred Training Window
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {TIME_SLOTS.map((slot) => {
                            const active = form.preferredTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, preferredTime: slot }))
                                }
                                className={`relative rounded-xl px-3 py-2.5 text-xs font-medium border text-left sm:text-center transition-colors cursor-pointer ${
                                  active
                                    ? 'text-[#171411] border-transparent'
                                    : 'bg-[#110F0D] text-[#B9B0A4] border-[#2D2823] hover:border-[#463F37]'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="time-slot-pill"
                                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                    className="absolute inset-0 rounded-xl bg-[#F7F3EC]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="relative z-10">{slot}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, y: -1.5 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                        className="w-full rounded-full bg-[#C83226] hover:bg-[#AD281D] text-[#F7F3EC] text-sm sm:text-base font-semibold py-3.5 px-6 transition-colors cursor-pointer shadow-[0_10px_28px_rgba(200,50,38,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EC]"
                      >
                        Send Enquiry
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Split Dark Footer mirroring Fitonist's clean 2-column footer */}
      <footer className="bg-[#0F0E0C] border-t border-[#1F1C18] pt-16 pb-12 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1F1C18]">
            {/* Brand & Head Office Summary */}
            <div className="md:col-span-5">
              <OlympiaLogo size="md" showWordmark />
              <p className="mt-4 text-sm text-[#A59C90] leading-relaxed max-w-sm">
                Olympia Fitness Zone (OFITZONE) — Lucknow&apos;s largest health and
                fitness network since 2000. Live healthy with us across 18 centers in
                Lucknow.
              </p>
              <p className="mt-4 text-xs text-[#8A8175] leading-relaxed max-w-sm">
                HO: {BRAND_CONTACT.hoAddress}
              </p>
            </div>

            {/* Quick Navigation Columns */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#F7F3EC]">Explore</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A59C90]">
                <li>
                  <a href="#programs" className="hover:text-[#F7F3EC] transition-colors">
                    Training Programs
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F7F3EC] transition-colors">
                    Club Gallery
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#F7F3EC] transition-colors">
                    Our Story &amp; Core
                  </a>
                </li>
                <li>
                  <a href="#centers" className="hover:text-[#F7F3EC] transition-colors">
                    Lucknow Centers
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F7F3EC] transition-colors">
                    Enquire Now
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#F7F3EC]">Connect</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A59C90]">
                <li>
                  <a
                    href={BRAND_CONTACT.primaryPhoneHref}
                    className="font-mono tabular-nums hover:text-[#F7F3EC] transition-colors"
                  >
                    {BRAND_CONTACT.primaryPhone}
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONTACT.emailHref}
                    className="hover:text-[#F7F3EC] transition-colors"
                  >
                    {BRAND_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONTACT.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F7F3EC] transition-colors"
                  >
                    Instagram · {BRAND_CONTACT.instagramHandle}
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F7F3EC] transition-colors"
                  >
                    WhatsApp Desk
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7D756B]">
            <p>© {new Date().getFullYear()} OLYMPIA OFITZONE. All rights reserved.</p>
            <p>{BRAND_CONTACT.hours}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

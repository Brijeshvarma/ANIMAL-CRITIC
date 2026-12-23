import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Compass, Heart } from 'lucide-react';
import { HERO_PANORAMA_URL } from '../data/conservationData';
import { TranslationBundle } from '../data/translations';

interface HeroSectionProps {
  t: TranslationBundle;
  discoveredCount: number;
  totalJourneyCount: number;
}

const PARTICLES = [
  { left: '12%', top: '24%', size: 4, delay: 0 },
  { left: '28%', top: '62%', size: 3, delay: 1.2 },
  { left: '46%', top: '34%', size: 5, delay: 0.6 },
  { left: '64%', top: '70%', size: 3, delay: 1.8 },
  { left: '78%', top: '28%', size: 4, delay: 0.9 },
  { left: '89%', top: '54%', size: 3, delay: 2.1 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  discoveredCount,
  totalJourneyCount,
}) => {
  const progressPct = Math.round((discoveredCount / totalJourneyCount) * 100);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-16 bg-[#09251F]"
    >
      {/* Slow Ken Burns Cinematic Backdrop */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_PANORAMA_URL}
          alt="Panoramic illustrated wildlife landscape showing mist-draped emerald mountains and ocean horizons"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover animate-ken-burns opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09251F]/70 via-[#09251F]/45 to-[#09251F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09251F]/75 via-transparent to-[#09251F]/65" />
      </div>

      {/* Subtle Floating Atmospheric Spores */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            className="absolute rounded-full bg-[#F5F0E6]/45"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [-10, 12, -10], opacity: [0.2, 0.65, 0.2] }}
            transition={{ duration: 6 + idx, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 py-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#F5F0E6]/80 mb-5"
        >
          {t.brandName} · {t.tagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl lg:text-8xl font-semibold tracking-tight text-white leading-[1.03] text-balance"
        >
          {t.hero.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#F5F0E6]/90 leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#explore"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md bg-[#967451] hover:bg-[#a9855f] text-white text-sm font-semibold tracking-wider transition-colors shadow-lg whitespace-nowrap shrink-0"
          >
            <Compass className="w-4 h-4" />
            {t.hero.startExploring}
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md border border-[#F5F0E6]/40 bg-[#09251F]/55 hover:bg-[#163D32]/85 text-[#F5F0E6] text-sm font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0"
          >
            <Heart className="w-4 h-4 text-[#967451]" />
            {t.hero.discoverMission}
          </a>
        </motion.div>

        {/* Discovery Counter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-12 max-w-md mx-auto bg-[#09251F]/75 backdrop-blur-md border border-[#F5F0E6]/15 rounded-lg px-6 py-4"
        >
          <div className="flex items-center justify-between text-xs tracking-[0.16em] text-[#F5F0E6]/85">
            <span className="font-mono-data font-medium text-white">
              {discoveredCount} / {totalJourneyCount} {t.controls.speciesDiscovered}
            </span>
            <span className="font-mono-data text-[#967451]">{progressPct}%</span>
          </div>
          <div className="mt-2.5 h-1.5 w-full bg-[#163D32] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#967451] transition-all duration-500 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#explore"
        className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#F5F0E6]/75 hover:text-white transition-colors"
      >
        <span>{t.hero.scrollDown}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </a>
    </section>
  );
};

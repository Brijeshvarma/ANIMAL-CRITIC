import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  MapPin,
  Volume2,
  X,
} from 'lucide-react';
import { BIOMES, IUCN_CATEGORIES } from '../data/conservationData';
import { getJourneySpeciesByBiome } from '../data/speciesAll';
import { TranslationBundle } from '../data/translations';
import { Species } from '../types/wildlife';
import { AmbienceMode, soundEngine } from '../utils/soundEngine';
import { AnimalArtwork } from './AnimalArtwork';
import { SpeciesMedia } from './SpeciesMedia';

interface InteractiveJourneyProps {
  t: TranslationBundle;
  discoveredIds: string[];
  onDiscoverSpecies: (species: Species) => void;
  onOpenFullProfile: (species: Species) => void;
  soundEnabled: boolean;
  onBiomeAmbienceSuggest: (mode: AmbienceMode) => void;
}

export const InteractiveJourney: React.FC<InteractiveJourneyProps> = ({
  t,
  discoveredIds,
  onDiscoverSpecies,
  onOpenFullProfile,
  soundEnabled,
  onBiomeAmbienceSuggest,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeBiomeIndex, setActiveBiomeIndex] = useState(0);
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [justDiscoveredId, setJustDiscoveredId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth horizontal cinematic pan across all 6 environments driven by vertical scroll
  const horizontalX = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', `-${((BIOMES.length - 1) / BIOMES.length) * 100}%`]
  );
  // Subtle background parallax lag for deeper 3D diorama feel
  const bgParallaxX = useTransform(scrollYProgress, [0, 1], ['0%', '-4%']);
  const progressBarScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const idx = Math.min(BIOMES.length - 1, Math.max(0, Math.round(v * (BIOMES.length - 1))));
      setActiveBiomeIndex((prev) => {
        if (prev !== idx) {
          if (soundEnabled) {
            onBiomeAmbienceSuggest(BIOMES[idx].ambienceType);
          }
          return idx;
        }
        return prev;
      });
    });
    return () => unsubscribe();
  }, [scrollYProgress, soundEnabled, onBiomeAmbienceSuggest]);

  useEffect(() => {
    if (!selectedSpecies) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSpecies(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedSpecies]);

  const jumpToBiome = (index: number) => {
    const clamped = Math.max(0, Math.min(BIOMES.length - 1, index));
    setActiveBiomeIndex(clamped);
    if (soundEnabled) {
      onBiomeAmbienceSuggest(BIOMES[clamped].ambienceType);
    }
    const container = scrollContainerRef.current;
    if (container && window.innerWidth >= 1024) {
      const rect = container.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const scrollableDistance = container.offsetHeight - window.innerHeight;
      const targetY = containerTop + (clamped / (BIOMES.length - 1)) * scrollableDistance;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handleAnimalClick = (species: Species) => {
    setSelectedSpecies(species);
    soundEngine.playSpeciesCall(species.soundProfile, 1, species.id);
  };

  const handleDiscoverClick = (species: Species) => {
    onDiscoverSpecies(species);
    soundEngine.playDiscoveryChime();
    setJustDiscoveredId(species.id);
    window.setTimeout(() => setJustDiscoveredId(null), 1400);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 48) {
      if (diff < 0 && activeBiomeIndex < BIOMES.length - 1) {
        jumpToBiome(activeBiomeIndex + 1);
      } else if (diff > 0 && activeBiomeIndex > 0) {
        jumpToBiome(activeBiomeIndex - 1);
      }
    }
    touchStartX.current = null;
  };

  const activeBiome = BIOMES[activeBiomeIndex];

  const renderAtmosphere = (type: string) => {
    if (type === 'snow') {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[10, 22, 35, 49, 63, 77, 91].map((left, i) => (
            <motion.span
              key={i}
              className="absolute -top-4 w-1.5 h-1.5 rounded-full bg-white/65"
              style={{ left: `${left}%` }}
              animate={{ y: ['0vh', '92vh'], x: [0, i % 2 === 0 ? 20 : -20, 0] }}
              transition={{ duration: 7 + (i % 3) * 2, repeat: Infinity, delay: i * 0.65, ease: 'linear' }}
            />
          ))}
        </div>
      );
    }
    if (type === 'underwater') {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[14, 30, 48, 65, 81].map((left, i) => (
            <motion.span
              key={i}
              className="absolute bottom-4 w-2.5 h-2.5 rounded-full border border-white/45 bg-white/15"
              style={{ left: `${left}%` }}
              animate={{ y: [0, -460], opacity: [0.15, 0.7, 0] }}
              transition={{ duration: 6 + i, repeat: Infinity, delay: i * 0.85, ease: 'easeOut' }}
            />
          ))}
        </div>
      );
    }
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[16, 38, 62, 84].map((left, i) => (
          <motion.span
            key={i}
            className="absolute top-1/3 w-1.5 h-1.5 rounded-full bg-[#F5F0E6]/45"
            style={{ left: `${left}%` }}
            animate={{ y: [-14, 18, -14], x: [-10, 14, -10], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 6 + i * 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
    );
  };

  const renderBiomeStage = (biome: (typeof BIOMES)[number], isDesktop = false) => {
    const animals = getJourneySpeciesByBiome(biome.id);

    return (
      <div className="relative w-full h-full overflow-hidden select-none">
        {/* Biome Backdrop Mural with subtle parallax shift on desktop */}
        <motion.div
          style={isDesktop ? { x: bgParallaxX } : undefined}
          className="absolute inset-0 w-[108%] h-full -left-[4%]"
        >
          <img
            src={biome.imageUrl}
            alt={`${biome.name} illustrated habitat`}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${biome.cropFrame ? 'scale-[1.09]' : 'scale-[1.02]'}`}
          />
        </motion.div>

        {/* Documentary Vignette & Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09251F]/80 via-[#09251F]/15 to-[#09251F]/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09251F]/35 via-transparent to-[#09251F]/35" />

        {renderAtmosphere(biome.atmosphereType)}

        {/* Biome Header Plate */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 pt-20 sm:pt-24">
          <div className="max-w-xl bg-[#09251F]/70 backdrop-blur-md border border-[#F5F0E6]/18 rounded-lg p-5 sm:p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#F5F0E6]/75">
              <span className="font-mono-data text-[#E2B783] font-semibold">
                BIOME {biome.index} / 06
              </span>
              <span aria-hidden="true">·</span>
              <span>{biome.subtitle}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white mt-2">
              {biome.name}
            </h2>
            <p className="mt-2.5 text-sm text-[#F5F0E6]/88 leading-relaxed">{biome.description}</p>
          </div>
        </div>

        {/* Naturally Positioned Interactive Wildlife */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {animals.map((species) => {
            const pos = species.journeyPosition ?? { x: 50, y: 65 };
            const isDiscovered = discoveredIds.includes(species.id);
            const isCelebrating = justDiscoveredId === species.id;
            const iucnInfo = IUCN_CATEGORIES.find((c) => c.code === species.status);

            return (
              <motion.button
                key={species.id}
                type="button"
                onClick={() => handleAnimalClick(species)}
                onMouseEnter={() => soundEngine.playHoverVocalization(species)}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                animate={
                  isCelebrating
                    ? { scale: [1, 1.24, 1], y: [0, -18, 0] }
                    : { y: [0, -6, 0] }
                }
                transition={
                  isCelebrating
                    ? { duration: 0.9 }
                    : { duration: 4.5 + (pos.x % 3), repeat: Infinity, ease: 'easeInOut' }
                }
                whileHover={{ scale: 1.1 }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#967451]"
                aria-label={`Inspect ${species.commonName} (${species.status})`}
              >
                {/* Dual-layer Creature Artwork + Wildlife Photo Medallion on Hover */}
                <div
                  className={`relative w-24 h-18 sm:w-32 sm:h-24 lg:w-36 lg:h-28 transition-all ${
                    isDiscovered
                      ? 'drop-shadow-[0_0_18px_rgba(226,183,131,0.5)]'
                      : 'opacity-95 hover:opacity-100'
                  }`}
                >
                  <AnimalArtwork species={species} compact />

                  {/* Circular documentary photo preview badge tucked cleanly at corner */}
                  <div className="hidden sm:block absolute -bottom-1 -left-1 w-9 h-9 rounded-full overflow-hidden border-2 border-[#F5F0E6]/80 shadow-lg group-hover:scale-125 transition-transform">
                    <SpeciesMedia species={species} />
                  </div>

                  {isDiscovered && (
                    <span
                      className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#1E6B52] text-white flex items-center justify-center shadow-md border border-[#F5F0E6]/75"
                      title="Discovered"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                </div>

                {/* Clean Nameplate */}
                <span className="mt-1.5 px-2.5 py-1 rounded bg-[#09251F]/90 border border-[#F5F0E6]/22 text-[11px] sm:text-xs font-medium text-white whitespace-nowrap shadow-md group-hover:border-[#E2B783] transition-colors flex items-center gap-1.5">
                  <span>{species.commonName}</span>
                  <span
                    className="font-mono-data text-[10px]"
                    style={{ color: iucnInfo?.color === '#1C1917' ? '#F5F0E6' : '#E2B783' }}
                  >
                    · {species.status}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="explore" className="relative bg-[#09251F]">
      {/* Intro Banner */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-14 border-t border-[#F5F0E6]/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.24em] uppercase text-[#967451] font-semibold">
            {t.journey.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white mt-2">
            {t.journey.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#F5F0E6]/80 max-w-2xl">
            {t.journey.instruction}
          </p>
        </div>
        <p className="text-xs sm:text-sm text-[#F5F0E6]/75 flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#967451] shrink-0" />
          <span>{t.journey.clickAnimalHint}</span>
        </p>
      </div>

      {/* DESKTOP: Vertical scroll drives horizontal biome panorama */}
      <div ref={scrollContainerRef} className="hidden lg:block relative h-[540vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Thin top documentary journey progress bar */}
          <div className="absolute top-16 left-0 right-0 z-30 h-0.5 bg-[#F5F0E6]/10">
            <motion.div
              style={{ scaleX: progressBarScale, transformOrigin: '0% 50%' }}
              className="h-full bg-[#E2B783]"
            />
          </div>

          <motion.div
            style={{ x: horizontalX, width: `${BIOMES.length * 100}%` }}
            className="flex h-full"
          >
            {BIOMES.map((biome) => (
              <div key={biome.id} className="w-screen h-full shrink-0">
                {renderBiomeStage(biome, true)}
              </div>
            ))}
          </motion.div>

          {/* Persistent Desktop Journey Controls */}
          <div className="absolute bottom-14 left-0 right-0 z-30 px-10 flex items-center justify-between pointer-events-none">
            <button
              type="button"
              onClick={() => jumpToBiome(activeBiomeIndex - 1)}
              disabled={activeBiomeIndex === 0}
              className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#09251F]/88 border border-[#F5F0E6]/20 text-xs font-medium text-white hover:bg-[#163D32] disabled:opacity-40 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              {t.journey.prevBiome}
            </button>

            <div className="pointer-events-auto flex items-center gap-1.5 bg-[#09251F]/88 backdrop-blur-md border border-[#F5F0E6]/18 rounded-lg px-3 py-2 shadow-xl">
              {BIOMES.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => jumpToBiome(idx)}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    idx === activeBiomeIndex
                      ? 'bg-[#967451] text-white'
                      : 'text-[#F5F0E6]/75 hover:text-white'
                  }`}
                >
                  {b.index}. {b.name}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => jumpToBiome(activeBiomeIndex + 1)}
              disabled={activeBiomeIndex === BIOMES.length - 1}
              className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#09251F]/88 border border-[#F5F0E6]/20 text-xs font-medium text-white hover:bg-[#163D32] disabled:opacity-40 cursor-pointer transition-colors"
            >
              {t.journey.nextBiome}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Swipeable Biome Stage */}
      <div
        className="lg:hidden relative h-[78vh] min-h-[540px] w-full overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBiome.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="w-full h-full"
          >
            {renderBiomeStage(activeBiome, false)}
          </motion.div>
        </AnimatePresence>

        {/* Mobile Biome Controls */}
        <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between gap-2 bg-[#09251F]/92 backdrop-blur-md border border-[#F5F0E6]/18 rounded-lg px-3 py-2">
          <button
            type="button"
            onClick={() => jumpToBiome(activeBiomeIndex - 1)}
            disabled={activeBiomeIndex === 0}
            className="p-2 rounded bg-[#163D32] text-white disabled:opacity-40 cursor-pointer"
            aria-label={t.journey.prevBiome}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {BIOMES.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => jumpToBiome(idx)}
                className={`px-2 py-1 rounded text-xs font-mono-data cursor-pointer whitespace-nowrap ${
                  idx === activeBiomeIndex ? 'bg-[#967451] text-white' : 'text-[#F5F0E6]/70'
                }`}
              >
                {b.index}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => jumpToBiome(activeBiomeIndex + 1)}
            disabled={activeBiomeIndex === BIOMES.length - 1}
            className="p-2 rounded bg-[#163D32] text-white disabled:opacity-40 cursor-pointer"
            aria-label={t.journey.nextBiome}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Animal Information Slide-Over Panel */}
      <AnimatePresence>
        {selectedSpecies && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
            onClick={() => setSelectedSpecies(null)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="w-full max-w-xl h-full bg-[#09251F] border-l border-[#F5F0E6]/15 overflow-y-auto p-6 sm:p-8 text-[#F5F0E6]"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${selectedSpecies.commonName} field panel`}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#F5F0E6]/12">
                <div>
                  <p className="text-xs font-mono-data uppercase tracking-widest text-[#967451]">
                    {selectedSpecies.scientificName}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-1">
                    {selectedSpecies.commonName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpecies(null)}
                  className="p-2 rounded-md bg-[#163D32] hover:bg-[#1e5143] text-white cursor-pointer"
                  aria-label="Close animal panel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Real Wildlife Photograph */}
              <div className="mt-5 rounded-lg overflow-hidden border border-[#F5F0E6]/15 aspect-[16/10]">
                <SpeciesMedia species={selectedSpecies} showCredit />
              </div>

              {/* Sound Call + Discovery Action */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    soundEngine.playSpeciesCall(selectedSpecies.soundProfile, 1, selectedSpecies.id)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#317D91] hover:bg-[#3a8fa5] text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  {t.journey.listenCall}
                </button>

                {(() => {
                  const alreadyDiscovered = discoveredIds.includes(selectedSpecies.id);
                  return (
                    <button
                      type="button"
                      onClick={() => handleDiscoverClick(selectedSpecies)}
                      disabled={alreadyDiscovered}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        alreadyDiscovered
                          ? 'bg-[#1E6B52] text-white cursor-default'
                          : 'bg-[#967451] hover:bg-[#aa855f] text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {alreadyDiscovered ? t.journey.alreadyDiscovered : t.journey.discoveredBtn}
                    </button>
                  );
                })()}
              </div>

              <p className="mt-2 text-xs text-[#F5F0E6]/65 italic">
                Acoustic note: {selectedSpecies.soundDescription}
              </p>

              {/* Status & Location Metadata */}
              {(() => {
                const statusInfo = IUCN_CATEGORIES.find((c) => c.code === selectedSpecies.status);
                return (
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#F5F0E6]/12">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#F5F0E6]/60 block">
                        IUCN Status
                      </span>
                      <div className="mt-1 flex items-center gap-2">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-mono-data font-semibold"
                          style={{
                            backgroundColor: statusInfo?.color ?? '#317D91',
                            color: statusInfo?.textColor ?? '#FFFFFF',
                          }}
                        >
                          {selectedSpecies.status}
                        </span>
                        <span className="text-sm font-medium text-white">
                          {statusInfo?.name}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#F5F0E6]/60 mt-1 block">
                        {selectedSpecies.assessmentDate}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#F5F0E6]/60 block">
                        {t.journey.location}
                      </span>
                      <p className="mt-1 text-sm text-[#F5F0E6]/90 flex items-start gap-1.5">
                        <MapPin className="w-4 h-4 text-[#967451] shrink-0 mt-0.5" />
                        <span>{selectedSpecies.distribution}</span>
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* Ecological Details */}
              <div className="mt-5 space-y-5 text-sm leading-relaxed">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                    {t.journey.habitat}
                  </h4>
                  <p className="mt-1 text-[#F5F0E6]/90">{selectedSpecies.habitat}</p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                    {t.journey.diet}
                  </h4>
                  <p className="mt-1 text-[#F5F0E6]/90">{selectedSpecies.diet}</p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                    {t.journey.facts}
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 list-disc list-inside text-[#F5F0E6]/90">
                    {selectedSpecies.interestingFacts.map((fact, idx) => (
                      <li key={idx}>{fact}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                    {t.journey.whyThreatened}
                  </h4>
                  <p className="mt-1 text-[#F5F0E6]/90">{selectedSpecies.threatDetails}</p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                    {t.journey.solutions}
                  </h4>
                  <p className="mt-1 text-[#F5F0E6]/90">{selectedSpecies.conservationEfforts}</p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F5F0E6]/12">
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedSpecies;
                    setSelectedSpecies(null);
                    onOpenFullProfile(target);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#F5F0E6] hover:bg-white text-[#09251F] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t.journey.viewFullProfile}
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

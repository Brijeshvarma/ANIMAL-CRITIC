import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, ShieldCheck, AlertTriangle } from 'lucide-react';
import { IUCN_CATEGORIES } from '../data/conservationData';
import { getSpeciesById } from '../data/speciesAll';
import { TranslationBundle } from '../data/translations';
import { IUCNCode, Species } from '../types/wildlife';
import { soundEngine } from '../utils/soundEngine';
import { AnimalArtwork } from './AnimalArtwork';

interface EndangeredAnimationStageProps {
  t: TranslationBundle;
  onSelectSpecies: (species: Species) => void;
}

const SPECTRUM_STAGES: {
  code: IUCNCode;
  speciesId: string;
  headline: string;
  lesson: string;
  canopyDensity: number;
}[] = [
  {
    code: 'LC',
    speciesId: 'arctic-fox',
    headline: 'Thriving Balance (Least Concern)',
    lesson: 'Connected habitats and intact prey webs sustain resilient, self-renewing populations.',
    canopyDensity: 1,
  },
  {
    code: 'NT',
    speciesId: 'emperor-penguin',
    headline: 'Early Warning (Near Threatened)',
    lesson: 'Subtle climate shifts or local habitat edges signal approaching vulnerability if left unaddressed.',
    canopyDensity: 0.82,
  },
  {
    code: 'VU',
    speciesId: 'polar-bear',
    headline: 'High Risk (Vulnerable)',
    lesson: 'Measurable habitat loss or warming shrinks safe breeding ranges across generations.',
    canopyDensity: 0.64,
  },
  {
    code: 'EN',
    speciesId: 'bengal-tiger',
    headline: 'Severe Decline (Endangered)',
    lesson: 'Fragmented corridors and acute pressures cut wild numbers steeply—yet targeted protection can turn the tide.',
    canopyDensity: 0.45,
  },
  {
    code: 'CR',
    speciesId: 'vaquita',
    headline: 'Edge of Silence (Critically Endangered)',
    lesson: 'Only dozens or even single-digit individuals remain. Every net removed and sanctuary guarded matters immediately.',
    canopyDensity: 0.25,
  },
  {
    code: 'EW',
    speciesId: 'spixs-macaw',
    headline: 'Gone from Wild Skies (Extinct in the Wild)',
    lesson: 'Survives solely through dedicated human breeding sanctuaries while native forests are patiently rebuilt.',
    canopyDensity: 0.14,
  },
  {
    code: 'EX',
    speciesId: 'passenger-pigeon',
    headline: 'Irreversible Loss (Extinct)',
    lesson: 'Not a single individual remains anywhere on Earth. Extinction is permanent—making prevention sacred.',
    canopyDensity: 0.06,
  },
];

export const EndangeredAnimationStage: React.FC<EndangeredAnimationStageProps> = ({
  t,
  onSelectSpecies,
}) => {
  const [stageIndex, setStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mode, setMode] = useState<'crisis' | 'restore'>('crisis');

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => {
        if (mode === 'crisis') {
          return prev >= SPECTRUM_STAGES.length - 1 ? 0 : prev + 1;
        } else {
          return prev <= 0 ? SPECTRUM_STAGES.length - 1 : prev - 1;
        }
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying, mode]);

  const activeStage = SPECTRUM_STAGES[stageIndex];
  const activeSpecies = useMemo(
    () => getSpeciesById(activeStage.speciesId),
    [activeStage.speciesId]
  );
  const iucnInfo = useMemo(
    () => IUCN_CATEGORIES.find((c) => c.code === activeStage.code),
    [activeStage.code]
  );

  // Number of animated flora trees visible based on stage health
  const visibleTrees = Math.max(1, Math.round(activeStage.canopyDensity * 9));

  return (
    <section className="py-20 bg-[#09251F] border-t border-[#F5F0E6]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#967451]">
              {t.animationStage.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white mt-2 text-balance">
              {t.animationStage.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F5F0E6]/80 max-w-2xl">
              {t.animationStage.subtitle}
            </p>
          </div>

          {/* Interactive Simulation Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#967451] hover:bg-[#a9855f] text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? t.animationStage.pause : t.animationStage.play}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('crisis');
                setStageIndex(0);
                setIsPlaying(true);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                mode === 'crisis'
                  ? 'bg-[#8B3A3A]/85 border-[#8B3A3A] text-white'
                  : 'border-[#F5F0E6]/20 text-[#F5F0E6]/80 hover:bg-[#163D32]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {t.animationStage.crisisMode}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('restore');
                setStageIndex(SPECTRUM_STAGES.length - 2);
                setIsPlaying(true);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                mode === 'restore'
                  ? 'bg-[#1E6B52] border-[#1E6B52] text-white'
                  : 'border-[#F5F0E6]/20 text-[#F5F0E6]/80 hover:bg-[#163D32]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.animationStage.restoreMode}
            </button>
            <button
              type="button"
              onClick={() => setStageIndex(0)}
              className="p-2 rounded-md border border-[#F5F0E6]/20 text-[#F5F0E6]/80 hover:text-white cursor-pointer"
              aria-label={t.animationStage.reset}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Big Documentary Animation Canvas */}
        <div className="relative rounded-xl overflow-hidden border border-[#F5F0E6]/15 bg-[#0b2b23] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Animated Ecological Diorama (Left 7 cols) */}
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[410px] overflow-hidden flex flex-col justify-between p-6 sm:p-8">
              {/* Sky shifts subtly from vibrant dawn to muted ash on EX */}
              <motion.div
                className="absolute inset-0"
                animate={{
                  background:
                    activeStage.code === 'EX'
                      ? 'linear-gradient(180deg, #1b1918 0%, #2b2724 70%, #141210 100%)'
                      : activeStage.code === 'CR' || activeStage.code === 'EW'
                      ? 'linear-gradient(180deg, #2b1d1b 0%, #163D32 70%, #09251F 100%)'
                      : 'linear-gradient(180deg, #163D32 0%, #23584A 65%, #09251F 100%)',
                }}
                transition={{ duration: 0.9 }}
              />

              {/* Animated Forest / Ocean Horizon Layer */}
              <svg
                viewBox="0 0 700 220"
                className="absolute bottom-0 left-0 right-0 w-full h-56 pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 170 Q150 130 320 162 T700 148 L700 220 L0 220 Z"
                  fill="#0f3229"
                  opacity={Math.max(0.25, activeStage.canopyDensity)}
                />
                {Array.from({ length: 9 }).map((_, idx) => {
                  const x = 45 + idx * 76;
                  const alive = idx < visibleTrees;
                  return (
                    <g
                      key={idx}
                      style={{
                        opacity: alive ? 0.9 : 0.12,
                        transform: alive ? 'scaleY(1)' : 'scaleY(0.4)',
                        transformOrigin: `${x}px 185px`,
                        transition: 'all 0.7s ease',
                      }}
                    >
                      <rect x={x - 3} y="138" width="6" height="46" fill="#967451" />
                      <polygon points={`${x},88 ${x - 24},146 ${x + 24},146`} fill="#1E6B52" />
                      <polygon points={`${x},106 ${x - 19},154 ${x + 19},154`} fill="#163D32" />
                    </g>
                  );
                })}
              </svg>

              {/* Top Spectrum Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="px-3 py-1 rounded text-xs font-mono-data font-semibold"
                  style={{
                    backgroundColor: iucnInfo?.color ?? '#317D91',
                    color: iucnInfo?.textColor ?? '#FFFFFF',
                  }}
                >
                  {activeStage.code} · {iucnInfo?.name}
                </span>
                <span className="text-xs font-mono-data text-[#F5F0E6]/75">
                  Ecosystem Integrity: {Math.round(activeStage.canopyDensity * 100)}%
                </span>
              </div>

              {/* Animated Featured Specimen Silhouette */}
              {activeSpecies && (
                <div className="relative z-10 my-auto flex flex-col items-center justify-center py-4">
                  <motion.div
                    key={activeSpecies.id}
                    initial={{ opacity: 0, scale: 0.88, y: 12 }}
                    animate={{
                      opacity: activeStage.code === 'EX' ? 0.38 : 1,
                      scale: 1,
                      y: [0, -6, 0],
                    }}
                    transition={{ duration: 0.65 }}
                    className="w-56 h-40 sm:w-64 sm:h-44 cursor-pointer"
                    onClick={() => {
                      soundEngine.playSpeciesCall(activeSpecies.soundProfile, 1, activeSpecies.id);
                      onSelectSpecies(activeSpecies);
                    }}
                    title="Click to inspect full profile"
                  >
                    <AnimalArtwork species={activeSpecies} compact />
                  </motion.div>
                  <button
                    type="button"
                    onClick={() => onSelectSpecies(activeSpecies)}
                    className="mt-2 px-3 py-1 rounded bg-[#09251F]/80 border border-[#F5F0E6]/20 text-xs text-white hover:border-[#967451] cursor-pointer"
                  >
                    {activeSpecies.commonName} ({activeSpecies.scientificName}) →
                  </button>
                </div>
              )}
            </div>

            {/* Narrative + Interactive Stepper (Right 5 cols) */}
            <div className="lg:col-span-5 bg-[#09251F]/90 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#F5F0E6]/10">
              <div>
                <p className="text-xs font-mono-data uppercase tracking-widest text-[#967451]">
                  Stage 0{stageIndex + 1} / 0{SPECTRUM_STAGES.length}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-2">
                  {activeStage.headline}
                </h3>
                <p className="mt-3 text-sm text-[#F5F0E6]/85 leading-relaxed">
                  {activeStage.lesson}
                </p>
                {activeSpecies && (
                  <p className="mt-4 text-xs text-[#F5F0E6]/70 border-t border-[#F5F0E6]/10 pt-4">
                    <strong className="text-[#F5F0E6]">Observed Pressure:</strong>{' '}
                    {activeSpecies.threatDetails}
                  </p>
                )}
              </div>

              {/* Interactive Timeline Scrubber */}
              <div className="mt-8">
                <p className="text-[11px] uppercase tracking-wider text-[#F5F0E6]/60 mb-3">
                  Select Conservation Stage
                </p>
                <div className="grid grid-cols-7 gap-1.5">
                  {SPECTRUM_STAGES.map((st, idx) => {
                    const cat = IUCN_CATEGORIES.find((c) => c.code === st.code);
                    const active = idx === stageIndex;
                    return (
                      <button
                        key={st.code}
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setStageIndex(idx);
                        }}
                        className={`py-2 rounded text-xs font-mono-data font-semibold transition-all cursor-pointer border ${
                          active
                            ? 'ring-2 ring-white scale-105 border-white'
                            : 'opacity-70 hover:opacity-100 border-transparent'
                        }`}
                        style={{
                          backgroundColor: cat?.color ?? '#317D91',
                          color: cat?.textColor ?? '#FFFFFF',
                        }}
                      >
                        {st.code}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

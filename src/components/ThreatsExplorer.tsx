import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { THREAT_CATEGORIES } from '../data/conservationData';
import { ALL_SPECIES } from '../data/speciesAll';
import { TranslationBundle } from '../data/translations';
import { Species, ThreatKey } from '../types/wildlife';
import { soundEngine } from '../utils/soundEngine';
import { SpeciesMedia } from './SpeciesMedia';

interface ThreatsExplorerProps {
  t: TranslationBundle;
  onSelectSpecies: (species: Species) => void;
}

function renderThreatIllustration(id: ThreatKey, accent: string) {
  switch (id) {
    case 'habitat-destruction':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-28 rounded bg-[#09251F]/60">
          <path d="M0 88 Q60 72 180 86 L180 110 L0 110 Z" fill="#163D32" />
          <polygon points="36,28 18,86 54,86" fill="#1E6B52" />
          <rect x="33" y="84" width="6" height="12" fill="#967451" />
          <rect x="92" y="76" width="14" height="12" rx="2" fill={accent} />
          <rect x="132" y="78" width="16" height="10" rx="2" fill={accent} opacity="0.7" />
        </svg>
      );
    case 'illegal-hunting':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-28 rounded bg-[#09251F]/60">
          <circle cx="90" cy="55" r="34" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="90" cy="55" r="14" fill="none" stroke="#F5F0E6" strokeWidth="1.5" opacity="0.6" />
          <line x1="90" y1="12" x2="90" y2="98" stroke="#F5F0E6" strokeOpacity="0.25" />
          <line x1="46" y1="55" x2="134" y2="55" stroke="#F5F0E6" strokeOpacity="0.25" />
        </svg>
      );
    case 'fishing-bycatch':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-28 rounded bg-[#09251F]/60">
          <path d="M0 24 Q45 14 90 24 T180 24 L180 110 L0 110 Z" fill="#317D91" fillOpacity="0.28" />
          <path d="M25 26 L75 88 M55 24 L105 88 M85 24 L135 88 M20 48 L140 48 M30 70 L145 70" stroke="#F5F0E6" strokeOpacity="0.45" strokeWidth="1.3" />
          <ellipse cx="90" cy="60" rx="18" ry="10" fill={accent} opacity="0.8" />
        </svg>
      );
    case 'climate-change':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-28 rounded bg-[#09251F]/60">
          <circle cx="132" cy="34" r="16" fill={accent} opacity="0.85" />
          <polygon points="18,90 48,46 82,90" fill="#F5F0E6" opacity="0.8" />
          <polygon points="62,90 92,56 122,90" fill="#CBD5E1" opacity="0.55" />
          <path d="M0 90 Q90 82 180 90 L180 110 L0 110 Z" fill="#317D91" opacity="0.5" />
        </svg>
      );
    case 'pollution':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-28 rounded bg-[#09251F]/60">
          <path d="M0 44 Q45 36 90 44 T180 44 L180 110 L0 110 Z" fill="#317D91" fillOpacity="0.32" />
          <rect x="44" y="54" width="14" height="22" rx="3" transform="rotate(-14 44 54)" fill="#F5F0E6" opacity="0.7" />
          <circle cx="114" cy="70" r="8" fill={accent} opacity="0.7" />
          <circle cx="136" cy="58" r="5" fill="#F5F0E6" opacity="0.45" />
        </svg>
      );
    case 'invasive-disease':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-28 rounded bg-[#09251F]/60">
          <circle cx="70" cy="56" r="18" fill="#163D32" stroke="#F5F0E6" strokeOpacity="0.5" />
          <circle cx="112" cy="56" r="14" fill={accent} opacity="0.85" />
          <circle cx="122" cy="40" r="7" fill={accent} opacity="0.65" />
          <circle cx="124" cy="74" r="6" fill={accent} opacity="0.65" />
        </svg>
      );
  }
}

export const ThreatsExplorer: React.FC<ThreatsExplorerProps> = ({ t, onSelectSpecies }) => {
  const [selectedThreatId, setSelectedThreatId] = useState<ThreatKey>('habitat-destruction');

  const activeThreat = useMemo(
    () => THREAT_CATEGORIES.find((th) => th.id === selectedThreatId) ?? THREAT_CATEGORIES[0],
    [selectedThreatId]
  );

  const affectedSpecies = useMemo(
    () => ALL_SPECIES.filter((sp) => sp.threats.includes(selectedThreatId)).slice(0, 8),
    [selectedThreatId]
  );

  return (
    <section id="conservation" className="py-24 bg-[#09251F] text-[#F5F0E6] border-t border-[#F5F0E6]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.24em] uppercase text-[#967451] font-semibold">
            {t.threats.kicker}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white mt-2">
            {t.threats.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F5F0E6]/80">{t.threats.subtitle}</p>
        </div>

        {/* 6 Interactive Threat Selector Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {THREAT_CATEGORIES.map((threat, idx) => {
            const isSelected = threat.id === selectedThreatId;
            return (
              <button
                key={threat.id}
                type="button"
                onClick={() => setSelectedThreatId(threat.id)}
                className={`text-left p-5 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#163D32] border-[#967451] shadow-lg'
                    : 'bg-[#0c2d25] border-[#F5F0E6]/12 hover:border-[#F5F0E6]/35'
                }`}
              >
                {renderThreatIllustration(threat.id, threat.accentColor)}
                <div className="mt-4 flex items-center justify-between text-xs font-mono-data text-[#967451]">
                  <span>0{idx + 1}</span>
                  <span>
                    {ALL_SPECIES.filter((s) => s.threats.includes(threat.id)).length} species impacted
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white mt-1">
                  {threat.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#F5F0E6]/80 leading-relaxed">
                  {threat.shortSummary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Threat Deep Dive + Affected Species */}
        <motion.div
          key={activeThreat.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-10 rounded-xl bg-[#163D32]/55 border border-[#F5F0E6]/15 p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                {activeThreat.title}
              </h3>
              <p className="text-sm sm:text-base text-[#F5F0E6]/90 leading-relaxed">
                {activeThreat.explanation}
              </p>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                  {t.threats.realExamples}
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-[#F5F0E6]/85 list-disc list-inside">
                  {activeThreat.realWorldExamples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#E2B783] font-semibold">
                  {t.threats.solutionsTitle}
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-[#F5F0E6]/90 list-disc list-inside">
                  {activeThreat.solutions.map((sol, i) => (
                    <li key={i}>{sol}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h4 className="text-xs uppercase tracking-widest text-[#967451] font-semibold mb-4">
                {t.threats.affectedSpecies}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {affectedSpecies.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onMouseEnter={() => soundEngine.playHoverVocalization(sp)}
                    onClick={() => {
                      soundEngine.playSpeciesCall(sp.soundProfile, 1, sp.id);
                      onSelectSpecies(sp);
                    }}
                    className="flex items-center gap-3.5 p-3 rounded-lg bg-[#09251F]/80 border border-[#F5F0E6]/12 hover:border-[#967451] text-left transition-colors cursor-pointer"
                  >
                    <div className="w-20 h-14 rounded overflow-hidden shrink-0">
                      <SpeciesMedia species={sp} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-lg font-semibold text-white truncate">
                        {sp.commonName}
                      </p>
                      <p className="text-xs font-mono-data text-[#967451]">
                        {sp.status} · {sp.scientificName}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

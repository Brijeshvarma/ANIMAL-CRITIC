import React, { useState } from 'react';
import { ChevronUp, Pause, Play, Radio, X } from 'lucide-react';
import { BREAKING_NEWS } from '../data/conservationData';
import { getSpeciesById } from '../data/speciesAll';
import { TranslationBundle } from '../data/translations';
import { Species } from '../types/wildlife';

interface BreakingNewsTickerProps {
  t: TranslationBundle;
  onSelectSpecies: (species: Species) => void;
}

export const BreakingNewsTicker: React.FC<BreakingNewsTickerProps> = ({
  t,
  onSelectSpecies,
}) => {
  const [paused, setPaused] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        className="fixed bottom-3 right-4 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#09251F]/92 border border-[#967451]/60 text-xs font-medium text-[#F5F0E6] shadow-lg hover:bg-[#163D32] cursor-pointer"
        aria-label="Open breaking conservation updates"
      >
        <Radio className="w-3.5 h-3.5 text-[#E2B783]" />
        <span>{t.news.label}</span>
        <ChevronUp className="w-3.5 h-3.5" />
      </button>
    );
  }

  const doubledItems = [...BREAKING_NEWS, ...BREAKING_NEWS];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#09251F]/95 backdrop-blur-md border-t border-[#F5F0E6]/15 text-[#F5F0E6] h-10 flex items-center"
      role="region"
      aria-label="Live breaking conservation updates"
    >
      {/* Left Label */}
      <div className="h-full px-3 sm:px-4 bg-[#967451] text-white flex items-center gap-1.5 text-[11px] font-mono-data font-semibold tracking-wider shrink-0">
        <Radio className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{t.news.label}</span>
      </div>

      {/* Marquee Track */}
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div
          className="animate-ticker flex items-center gap-10 px-4"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {doubledItems.map((item, idx) => {
            const sp = getSpeciesById(item.speciesId);
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => sp && onSelectSpecies(sp)}
                className="inline-flex items-center gap-2.5 text-xs whitespace-nowrap hover:text-[#E2B783] transition-colors cursor-pointer"
              >
                <span className="font-mono-data text-[10px] uppercase text-[#E2B783]">
                  [{item.region}]
                </span>
                <span>{item.headline}</span>
                <span className="text-[#F5F0E6]/45" aria-hidden="true">
                  ·
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-1 px-2 shrink-0 border-l border-[#F5F0E6]/10 h-full bg-[#09251F]">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="p-1.5 rounded hover:bg-[#163D32] text-[#F5F0E6]/80 hover:text-white cursor-pointer"
          aria-label={paused ? 'Resume news ticker' : 'Pause news ticker'}
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          className="p-1.5 rounded hover:bg-[#163D32] text-[#F5F0E6]/80 hover:text-white cursor-pointer"
          aria-label="Minimize news ticker"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

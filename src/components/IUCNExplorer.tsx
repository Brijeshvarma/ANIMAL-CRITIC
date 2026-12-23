import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { IUCN_CATEGORIES, IUCN_CRITERIA } from '../data/conservationData';
import { ALL_SPECIES, getSpeciesById } from '../data/speciesAll';
import { TranslationBundle } from '../data/translations';
import { IUCNCode, Species } from '../types/wildlife';

interface IUCNExplorerProps {
  t: TranslationBundle;
  onSelectSpecies: (species: Species) => void;
}

export const IUCNExplorer: React.FC<IUCNExplorerProps> = ({ t, onSelectSpecies }) => {
  const [selectedCode, setSelectedCode] = useState<IUCNCode>('CR');

  const activeCategory =
    IUCN_CATEGORIES.find((c) => c.code === selectedCode) ?? IUCN_CATEGORIES[2];
  const exampleSpecies = getSpeciesById(activeCategory.exampleSpeciesId);

  return (
    <section className="py-24 bg-[#F5F0E6] text-[#09251F] border-t border-[#09251F]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#967451] font-semibold">
              {t.iucn.kicker}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#09251F] mt-2">
              {t.iucn.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#09251F]/80">{t.iucn.subtitle}</p>
          </div>

          <a
            href="https://www.iucnredlist.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#09251F] hover:bg-[#163D32] text-white text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-4 h-4" />
            {t.iucn.officialLinkText}
          </a>
        </div>

        {/* Interactive 9-Category Spectrum Diagram */}
        <div className="mt-10 bg-white border border-[#09251F]/12 rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
            {IUCN_CATEGORIES.map((cat) => {
              const active = cat.code === selectedCode;
              const count = ALL_SPECIES.filter((s) => s.status === cat.code).length;
              return (
                <button
                  key={cat.code}
                  type="button"
                  onClick={() => setSelectedCode(cat.code)}
                  className={`p-3.5 rounded-lg text-left transition-all cursor-pointer border ${
                    active
                      ? 'ring-2 ring-[#09251F] scale-[1.03] border-[#09251F]'
                      : 'border-transparent opacity-85 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: cat.color, color: cat.textColor }}
                >
                  <div className="font-mono-data text-lg font-bold">{cat.code}</div>
                  <div className="text-[11px] font-medium leading-tight mt-1">{cat.name}</div>
                  <div className="text-[10px] font-mono-data opacity-80 mt-2">
                    {count} in archive
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Category Explanation */}
          <div className="mt-8 pt-8 border-t border-[#09251F]/12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="px-3 py-1 rounded font-mono-data text-sm font-bold"
                  style={{
                    backgroundColor: activeCategory.color,
                    color: activeCategory.textColor,
                  }}
                >
                  {activeCategory.code}
                </span>
                <h3 className="font-display text-3xl font-semibold text-[#09251F]">
                  {activeCategory.name}
                </h3>
                <span className="text-xs font-mono-data text-[#967451]">
                  · {activeCategory.riskLevel}
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-base text-[#09251F]/85 leading-relaxed max-w-3xl">
                {activeCategory.description}
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#F5F0E6] rounded-lg p-4 border border-[#09251F]/12">
              <span className="text-[11px] uppercase tracking-wider text-[#967451] font-semibold block">
                {t.iucn.exampleLabel}
              </span>
              <p className="font-display text-xl font-semibold text-[#09251F] mt-1">
                {activeCategory.exampleSpecies}
              </p>
              {exampleSpecies && (
                <button
                  type="button"
                  onClick={() => onSelectSpecies(exampleSpecies)}
                  className="mt-3 text-xs font-semibold text-[#163D32] underline hover:text-[#967451] cursor-pointer"
                >
                  Inspect {exampleSpecies.commonName} Profile →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Five Assessment Criteria (A-E) */}
        <div className="mt-14">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#09251F]">
            {t.iucn.criteriaTitle}
          </h3>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {IUCN_CRITERIA.map((cr) => (
              <div
                key={cr.code}
                className="p-5 rounded-lg bg-white border border-[#09251F]/12 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono-data text-xs font-bold px-2.5 py-1 rounded bg-[#163D32] text-white">
                    Criterion {cr.code}
                  </span>
                  <h4 className="font-display text-xl font-semibold text-[#09251F] mt-3">
                    {cr.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#09251F]/80 leading-relaxed">{cr.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

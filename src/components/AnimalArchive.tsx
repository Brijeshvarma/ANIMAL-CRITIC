import React, { useMemo, useState } from 'react';
import { LayoutGrid, List, RotateCcw, Search, Volume2 } from 'lucide-react';
import { IUCN_CATEGORIES, THREAT_CATEGORIES } from '../data/conservationData';
import { ALL_SPECIES, IUCN_SEVERITY_ORDER } from '../data/speciesAll';
import { TranslationBundle } from '../data/translations';
import { ArchiveRegion, IUCNCode, Species, ThreatKey } from '../types/wildlife';
import { soundEngine } from '../utils/soundEngine';
import { SpeciesMedia } from './SpeciesMedia';

interface AnimalArchiveProps {
  t: TranslationBundle;
  onSelectSpecies: (species: Species) => void;
  discoveredIds: string[];
}

const ARCHIVE_REGIONS: ArchiveRegion[] = [
  'Africa',
  'Asia',
  'Europe',
  'North America',
  'South America',
  'Oceania',
  'Arctic and Antarctica',
  'Oceans',
];

type SortMode = 'alpha-asc' | 'alpha-desc' | 'threat-desc' | 'threat-asc';

export const AnimalArchive: React.FC<AnimalArchiveProps> = ({
  t,
  onSelectSpecies,
  discoveredIds,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<ArchiveRegion | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<IUCNCode | 'all'>('all');
  const [threatFilter, setThreatFilter] = useState<ThreatKey | 'all'>('all');
  const [sortMode, setSortMode] = useState<SortMode>('threat-desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ALL_SPECIES.filter((s) => {
      if (
        q &&
        !s.commonName.toLowerCase().includes(q) &&
        !s.scientificName.toLowerCase().includes(q) &&
        !s.habitat.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (regionFilter !== 'all' && !s.regions.includes(regionFilter)) {
        return false;
      }
      if (statusFilter !== 'all' && s.status !== statusFilter) {
        return false;
      }
      if (threatFilter !== 'all' && !s.threats.includes(threatFilter)) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'alpha-asc') return a.commonName.localeCompare(b.commonName);
      if (sortMode === 'alpha-desc') return b.commonName.localeCompare(a.commonName);
      if (sortMode === 'threat-desc') {
        const diff = IUCN_SEVERITY_ORDER[a.status] - IUCN_SEVERITY_ORDER[b.status];
        return diff !== 0 ? diff : a.commonName.localeCompare(b.commonName);
      }
      const diff = IUCN_SEVERITY_ORDER[b.status] - IUCN_SEVERITY_ORDER[a.status];
      return diff !== 0 ? diff : a.commonName.localeCompare(b.commonName);
    });
  }, [searchQuery, regionFilter, statusFilter, threatFilter, sortMode]);

  const resetFilters = () => {
    setSearchQuery('');
    setRegionFilter('all');
    setStatusFilter('all');
    setThreatFilter('all');
    setSortMode('threat-desc');
  };

  return (
    <section id="archive" className="py-24 bg-[#F5F0E6] text-[#09251F]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#09251F]/15">
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#967451] font-semibold">
              {t.archive.kicker}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#09251F] mt-2">
              {t.archive.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#09251F]/75 max-w-2xl">
              {t.archive.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono-data text-[#09251F]/70">
              {filteredSpecies.length} / {ALL_SPECIES.length} {t.archive.showingCount}
            </span>
            <div className="flex items-center rounded-md border border-[#09251F]/20 bg-white/60 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#09251F] text-white' : 'text-[#09251F]/70'
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#09251F] text-white' : 'text-[#09251F]/70'
                }`}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search, Filter & Sort Toolbar */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
          {/* Search Input */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-[#09251F]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.archive.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-md bg-white border border-[#09251F]/20 text-sm text-[#09251F] placeholder:text-[#09251F]/45 focus:outline-none focus:border-[#163D32]"
            />
          </div>

          {/* Region Filter */}
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as ArchiveRegion | 'all')}
            aria-label="Filter by region"
            className="px-3 py-2.5 rounded-md bg-white border border-[#09251F]/20 text-sm text-[#09251F] focus:outline-none focus:border-[#163D32] cursor-pointer"
          >
            <option value="all">{t.archive.allRegions}</option>
            {ARCHIVE_REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          {/* IUCN Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as IUCNCode | 'all')}
            aria-label="Filter by conservation status"
            className="px-3 py-2.5 rounded-md bg-white border border-[#09251F]/20 text-sm text-[#09251F] focus:outline-none focus:border-[#163D32] cursor-pointer"
          >
            <option value="all">{t.archive.allStatuses}</option>
            {IUCN_CATEGORIES.map((cat) => (
              <option key={cat.code} value={cat.code}>
                {cat.code} — {cat.name}
              </option>
            ))}
          </select>

          {/* Threat Filter */}
          <select
            value={threatFilter}
            onChange={(e) => setThreatFilter(e.target.value as ThreatKey | 'all')}
            aria-label="Filter by threat"
            className="px-3 py-2.5 rounded-md bg-white border border-[#09251F]/20 text-sm text-[#09251F] focus:outline-none focus:border-[#163D32] cursor-pointer"
          >
            <option value="all">{t.archive.allThreats}</option>
            {THREAT_CATEGORIES.map((th) => (
              <option key={th.id} value={th.id}>
                {th.title}
              </option>
            ))}
          </select>

          {/* Sort Mode + Reset */}
          <div className="flex items-center gap-2">
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              aria-label="Sort species"
              className="flex-1 min-w-0 px-3 py-2.5 rounded-md bg-white border border-[#09251F]/20 text-sm text-[#09251F] focus:outline-none focus:border-[#163D32] cursor-pointer"
            >
              <option value="threat-desc">{t.archive.sortMostThreatened}</option>
              <option value="threat-asc">{t.archive.sortLeastThreatened}</option>
              <option value="alpha-asc">{t.archive.sortAlphaAsc}</option>
              <option value="alpha-desc">{t.archive.sortAlphaDesc}</option>
            </select>
            <button
              type="button"
              onClick={resetFilters}
              title={t.archive.resetFilters}
              className="p-2.5 rounded-md bg-[#09251F] hover:bg-[#163D32] text-white cursor-pointer shrink-0 transition-colors"
              aria-label={t.archive.resetFilters}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Results */}
        {filteredSpecies.length === 0 ? (
          <div className="mt-12 text-center py-16 border border-dashed border-[#09251F]/25 rounded-xl bg-white/40">
            <p className="text-base text-[#09251F]/75">{t.archive.noResults}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-5 py-2.5 rounded-md bg-[#09251F] text-white text-xs font-semibold cursor-pointer"
            >
              {t.archive.resetFilters}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSpecies.map((species) => {
              const statusInfo = IUCN_CATEGORIES.find((c) => c.code === species.status);
              const isDiscovered = discoveredIds.includes(species.id);

              return (
                <article
                  key={species.id}
                  onMouseEnter={() => soundEngine.playHoverVocalization(species)}
                  className="group bg-white border border-[#09251F]/12 rounded-lg overflow-hidden flex flex-col hover:border-[#967451] transition-all shadow-sm hover:shadow-lg"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#09251F]">
                    <SpeciesMedia
                      species={species}
                      className="group-hover:scale-105 transition-transform duration-700"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playSpeciesCall(species.soundProfile, 1, species.id);
                      }}
                      title={t.journey.listenCall}
                      aria-label={`Play ${species.commonName} call`}
                      className="absolute bottom-3 right-3 p-2 rounded-full bg-[#09251F]/85 hover:bg-[#317D91] text-white transition-colors cursor-pointer shadow-md"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className="px-2 py-0.5 rounded font-mono-data font-semibold text-[11px]"
                          style={{
                            backgroundColor: statusInfo?.color ?? '#317D91',
                            color: statusInfo?.textColor ?? '#FFFFFF',
                          }}
                        >
                          {species.status} · {statusInfo?.name}
                        </span>
                        {isDiscovered && (
                          <span className="text-[11px] font-medium text-[#163D32]">
                            Discovered
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#09251F] mt-3">
                        {species.commonName}
                      </h3>
                      <p className="text-xs italic text-[#967451]">{species.scientificName}</p>

                      <p className="mt-2.5 text-xs text-[#09251F]/70 line-clamp-2">
                        <strong className="font-semibold text-[#09251F]/90">Habitat:</strong>{' '}
                        {species.habitat}
                      </p>
                      <p className="mt-2 text-xs text-[#09251F]/80 leading-relaxed line-clamp-2">
                        {species.shortDescription}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playSpeciesCall(species.soundProfile, 1, species.id);
                        onSelectSpecies(species);
                      }}
                      className="mt-5 w-full py-2.5 rounded-md bg-[#163D32] hover:bg-[#09251F] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                    >
                      {t.archive.viewDetails}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 divide-y divide-[#09251F]/12 border border-[#09251F]/12 rounded-lg bg-white overflow-hidden">
            {filteredSpecies.map((species) => {
              const statusInfo = IUCN_CATEGORIES.find((c) => c.code === species.status);
              return (
                <div
                  key={species.id}
                  onMouseEnter={() => soundEngine.playHoverVocalization(species)}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F5F0E6]/45 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-24 h-16 rounded overflow-hidden shrink-0 border border-[#09251F]/15">
                      <SpeciesMedia species={species} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-semibold text-[#09251F]">
                          {species.commonName}
                        </h3>
                        <span className="text-xs italic text-[#967451]">
                          ({species.scientificName})
                        </span>
                        <span
                          className="px-2 py-0.5 rounded font-mono-data text-[11px] font-semibold"
                          style={{
                            backgroundColor: statusInfo?.color ?? '#317D91',
                            color: statusInfo?.textColor ?? '#FFFFFF',
                          }}
                        >
                          {species.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#09251F]/75 mt-1 truncate">
                        {species.regions.join(' · ')} — {species.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => soundEngine.playSpeciesCall(species.soundProfile, 1, species.id)}
                      className="p-2 rounded border border-[#09251F]/20 text-[#09251F] hover:bg-[#F5F0E6] cursor-pointer"
                      aria-label={`Listen to ${species.commonName}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playSpeciesCall(species.soundProfile, 1, species.id);
                        onSelectSpecies(species);
                      }}
                      className="px-4 py-2 rounded bg-[#163D32] hover:bg-[#09251F] text-white text-xs font-semibold cursor-pointer"
                    >
                      {t.archive.viewDetails}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

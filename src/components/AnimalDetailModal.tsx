import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Share2,
  Volume2,
  X,
} from 'lucide-react';
import { IUCN_CATEGORIES } from '../data/conservationData';
import { getSpeciesById } from '../data/speciesAll';
import { Species } from '../types/wildlife';
import { soundEngine } from '../utils/soundEngine';
import { SpeciesMedia } from './SpeciesMedia';

interface AnimalDetailModalProps {
  species: Species | null;
  onClose: () => void;
  onSelectSpecies: (species: Species) => void;
  discoveredIds: string[];
  onDiscoverSpecies: (species: Species) => void;
}

export const AnimalDetailModal: React.FC<AnimalDetailModalProps> = ({
  species,
  onClose,
  onSelectSpecies,
  discoveredIds,
  onDiscoverSpecies,
}) => {
  const [copied, setCopied] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!species) return;
    modalRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [species, onClose]);

  if (!species) return null;

  const statusInfo = IUCN_CATEGORIES.find((c) => c.code === species.status);
  const isDiscovered = discoveredIds.includes(species.id);
  const relatedSpecies = species.relatedIds
    .map((id) => getSpeciesById(id))
    .filter((s): s is Species => Boolean(s));

  const handleShare = async () => {
    const shareText = `${species.commonName} (${species.scientificName}) — IUCN Status: ${species.status} (${statusInfo?.name}). Explore on WILD EARTH.`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${species.commonName} · WILD EARTH`,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#09251F]/95 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={`${species.commonName} complete museum profile`}
      >
        {/* Top Sticky Profile Toolbar */}
        <div className="sticky top-0 z-30 bg-[#09251F]/92 backdrop-blur-md border-b border-[#F5F0E6]/12">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5F0E6] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Exhibition
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#F5F0E6]/20 text-xs font-medium text-[#F5F0E6] hover:bg-[#163D32] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#1E6B52]" /> : <Share2 className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Share Profile'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-md bg-[#163D32] hover:bg-[#1e5143] text-white cursor-pointer"
                aria-label="Close detail view"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-10 sm:py-14 text-[#F5F0E6]">
          {/* 1–4. Hero Header & Plates */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-xl overflow-hidden border border-[#F5F0E6]/20 shadow-2xl aspect-[16/11]">
                <SpeciesMedia species={species} variant="portrait" showCredit />
              </div>

              {/* 3-Plate Image Gallery */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg overflow-hidden border border-[#F5F0E6]/15 aspect-[4/3]">
                  <SpeciesMedia species={species} variant="portrait" />
                </div>
                <div className="rounded-lg overflow-hidden border border-[#F5F0E6]/15 aspect-[4/3]">
                  <SpeciesMedia species={species} variant="habitat" />
                </div>
                <div className="rounded-lg overflow-hidden border border-[#F5F0E6]/15 aspect-[4/3]">
                  <SpeciesMedia species={species} variant="range" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="px-3 py-1 rounded font-mono-data text-xs font-semibold"
                    style={{
                      backgroundColor: statusInfo?.color ?? '#317D91',
                      color: statusInfo?.textColor ?? '#FFFFFF',
                    }}
                  >
                    {species.status} — {statusInfo?.name}
                  </span>
                  <span className="text-xs font-mono-data text-[#F5F0E6]/70">
                    {species.assessmentDate}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-6xl font-semibold text-white mt-4">
                  {species.commonName}
                </h1>
                <p className="text-lg italic text-[#967451] mt-1">{species.scientificName}</p>
                <p className="mt-4 text-base text-[#F5F0E6]/90 leading-relaxed">
                  {species.shortDescription}
                </p>
              </div>

              {/* Interactive Sound & Discovery */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => soundEngine.playSpeciesCall(species.soundProfile, 1, species.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#317D91] hover:bg-[#3c91a7] text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  Listen to Species Call
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onDiscoverSpecies(species);
                    soundEngine.playDiscoveryChime();
                  }}
                  disabled={isDiscovered}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    isDiscovered
                      ? 'bg-[#1E6B52] text-white cursor-default'
                      : 'bg-[#967451] hover:bg-[#aa855f] text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isDiscovered ? 'Recorded in Your Field Log' : 'Mark Species Discovered'}
                </button>
              </div>

              {/* 5–8. Population, Habitat, Distribution, Diet */}
              <dl className="divide-y divide-[#F5F0E6]/12 border-y border-[#F5F0E6]/12 text-sm">
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs uppercase tracking-wider text-[#967451] font-semibold">
                    5. Population Data
                  </dt>
                  <dd className="sm:col-span-2 text-[#F5F0E6]/90">
                    {species.population || 'Information currently unavailable.'}
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs uppercase tracking-wider text-[#967451] font-semibold">
                    6. Natural Habitat
                  </dt>
                  <dd className="sm:col-span-2 text-[#F5F0E6]/90">{species.habitat}</dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs uppercase tracking-wider text-[#967451] font-semibold">
                    7. Geographical Range
                  </dt>
                  <dd className="sm:col-span-2 text-[#F5F0E6]/90">{species.distribution}</dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs uppercase tracking-wider text-[#967451] font-semibold">
                    8. Diet
                  </dt>
                  <dd className="sm:col-span-2 text-[#F5F0E6]/90">{species.diet}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* 9–16. Comprehensive Museum Dossier Sections */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg bg-[#163D32]/40 border border-[#F5F0E6]/10">
              <h2 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                9. Physical Characteristics
              </h2>
              <p className="mt-2.5 text-sm text-[#F5F0E6]/90 leading-relaxed">
                {species.physicalCharacteristics}
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#163D32]/40 border border-[#F5F0E6]/10">
              <h2 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                10. Behaviour
              </h2>
              <p className="mt-2.5 text-sm text-[#F5F0E6]/90 leading-relaxed">
                {species.behaviour}
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#163D32]/40 border border-[#F5F0E6]/10">
              <h2 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                11. Reproduction & Life History
              </h2>
              <p className="mt-2.5 text-sm text-[#F5F0E6]/90 leading-relaxed">
                {species.reproduction}
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#163D32]/40 border border-[#F5F0E6]/10">
              <h2 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                12. Main Threats
              </h2>
              <p className="mt-2.5 text-sm text-[#F5F0E6]/90 leading-relaxed">
                {species.threatDetails}
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#163D32]/40 border border-[#F5F0E6]/10">
              <h2 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                13. Why This Species Matters
              </h2>
              <p className="mt-2.5 text-sm text-[#F5F0E6]/90 leading-relaxed">
                {species.whyItMatters}
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#163D32]/40 border border-[#F5F0E6]/10">
              <h2 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                14. Conservation Efforts
              </h2>
              <p className="mt-2.5 text-sm text-[#F5F0E6]/90 leading-relaxed">
                {species.conservationEfforts}
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#163D32]/55 border border-[#967451]/40">
              <h2 className="text-xs uppercase tracking-widest text-[#E2B783] font-semibold">
                15. What Humans Can Do to Help
              </h2>
              <p className="mt-2.5 text-sm text-white leading-relaxed">
                {species.howHumansCanHelp}
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#163D32]/40 border border-[#F5F0E6]/10">
              <h2 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
                16. References & Verified Data Sources
              </h2>
              <ul className="mt-2.5 space-y-1 text-sm text-[#F5F0E6]/85 list-disc list-inside">
                {species.sources.map((src, i) => (
                  <li key={i}>{src}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs font-mono-data text-[#F5F0E6]/60">
                Verification record: {species.assessmentDate}
              </p>
            </div>
          </div>

          {/* Related Species */}
          {relatedSpecies.length > 0 && (
            <div className="mt-14 pt-8 border-t border-[#F5F0E6]/15">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Related Species in Exhibition
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {relatedSpecies.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onMouseEnter={() => soundEngine.playHoverVocalization(rel)}
                    onClick={() => {
                      soundEngine.playSpeciesCall(rel.soundProfile, 1, rel.id);
                      onSelectSpecies(rel);
                    }}
                    className="text-left rounded-lg overflow-hidden bg-[#163D32]/45 border border-[#F5F0E6]/15 hover:border-[#967451] transition-colors cursor-pointer"
                  >
                    <div className="aspect-[16/10]">
                      <SpeciesMedia species={rel} variant="portrait" />
                    </div>
                    <div className="p-4">
                      <p className="font-display text-xl font-semibold text-white">
                        {rel.commonName}
                      </p>
                      <p className="text-xs italic text-[#F5F0E6]/70">
                        {rel.scientificName} · {rel.status}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

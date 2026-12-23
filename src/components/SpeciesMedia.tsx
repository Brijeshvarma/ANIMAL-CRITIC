import React, { useState } from 'react';
import { SPECIES_PHOTOS } from '../data/speciesPhotos';
import { Species } from '../types/wildlife';
import { AnimalArtwork } from './AnimalArtwork';

interface SpeciesMediaProps {
  species: Species;
  variant?: 'portrait' | 'habitat' | 'range';
  className?: string;
  showCredit?: boolean;
}

/**
 * Renders verified web-searched Wikimedia Commons wildlife photography for each species,
 * with a crisp loading skeleton and automatic fallback to museum-grade SVG illustration
 * if offline or unreachable (Zero-Broken-Image Policy).
 */
export const SpeciesMedia: React.FC<SpeciesMediaProps> = ({
  species,
  variant = 'portrait',
  className = '',
  showCredit = false,
}) => {
  const photoUrl = SPECIES_PHOTOS[species.id];
  const [imgError, setImgError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Use bespoke museum SVG plates for habitat & range gallery studies, and real photo for primary portrait!
  if (!photoUrl || imgError || variant === 'habitat' || variant === 'range') {
    return <AnimalArtwork species={species} variant={variant} className={className} />;
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#09251F] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#163D32] via-[#09251F] to-[#133128] animate-pulse" />
      )}
      <img
        src={photoUrl}
        alt={`${species.commonName} (${species.scientificName}) in natural wildlife photography`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-all duration-700 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09251F]/65 via-transparent to-[#09251F]/15" />
      {showCredit && (
        <span className="pointer-events-none absolute bottom-2 left-2.5 text-[10px] font-mono-data tracking-wider text-[#F5F0E6]/75 bg-[#09251F]/70 px-2 py-0.5 rounded">
          Archival Photo · Wikimedia Commons
        </span>
      )}
    </div>
  );
};

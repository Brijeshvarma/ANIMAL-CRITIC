import { JOURNEY_SPECIES } from './speciesJourney';
import { ARCHIVE_EXTRA_SPECIES } from './speciesArchiveExtra';
import { IUCNCode, Species } from '../types/wildlife';

export const ALL_SPECIES: Species[] = [...JOURNEY_SPECIES, ...ARCHIVE_EXTRA_SPECIES];

export { JOURNEY_SPECIES };

export const IUCN_SEVERITY_ORDER: Record<IUCNCode, number> = {
  EX: 0,
  EW: 1,
  CR: 2,
  EN: 3,
  VU: 4,
  NT: 5,
  LC: 6,
  DD: 7,
  NE: 8,
};

export function getSpeciesById(id: string): Species | undefined {
  return ALL_SPECIES.find((s) => s.id === id);
}

export function getJourneySpeciesByBiome(biomeId: string): Species[] {
  return JOURNEY_SPECIES.filter((s) => s.journeyBiome === biomeId);
}

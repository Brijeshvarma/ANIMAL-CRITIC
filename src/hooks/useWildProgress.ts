import { useCallback, useEffect, useMemo, useState } from 'react';
import { JOURNEY_SPECIES } from '../data/speciesJourney';
import { Language } from '../types/wildlife';

const STORAGE_KEYS = {
  DISCOVERED: 'wildearth_discovered_species_v1',
  ACTIONS: 'wildearth_completed_actions_v1',
  LANGUAGE: 'wildearth_language_v1',
};

const OCEAN_JOURNEY_IDS = [
  'beluga-whale',
  'narwhal',
  'blue-whale',
  'sea-turtle',
  'humpback-whale',
  'vaquita',
  'sea-otter',
];

const FOREST_JOURNEY_IDS = [
  'giant-panda',
  'red-panda',
  'orangutan',
  'bengal-tiger',
  'mountain-gorilla',
  'sloth',
  'jaguar',
  'koala',
];

export function useWildProgress() {
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DISCOVERED);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? Array.from(new Set(parsed)) : [];
    } catch {
      return [];
    }
  });

  const [completedActions, setCompletedActions] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ACTIONS);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? Array.from(new Set(parsed)) : [];
    } catch {
      return [];
    }
  });

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
      if (saved === 'en' || saved === 'te' || saved === 'hi') return saved;
      return 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DISCOVERED, JSON.stringify(discoveredIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [discoveredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIONS, JSON.stringify(completedActions));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedActions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  const journeyIdSet = useMemo(() => new Set(JOURNEY_SPECIES.map((s) => s.id)), []);

  const discoveredJourneyCount = useMemo(
    () => discoveredIds.filter((id) => journeyIdSet.has(id)).length,
    [discoveredIds, journeyIdSet]
  );

  const markDiscovered = useCallback((speciesId: string): boolean => {
    let added = false;
    setDiscoveredIds((prev) => {
      if (prev.includes(speciesId)) return prev;
      added = true;
      return [...prev, speciesId];
    });
    return added;
  }, []);

  const toggleAction = useCallback((actionId: string) => {
    setCompletedActions((prev) =>
      prev.includes(actionId) ? prev.filter((id) => id !== actionId) : [...prev, actionId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setDiscoveredIds([]);
    setCompletedActions([]);
    try {
      localStorage.removeItem(STORAGE_KEYS.DISCOVERED);
      localStorage.removeItem(STORAGE_KEYS.ACTIONS);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const unlockedAchievements = useMemo(() => {
    const unlocked = new Set<string>();
    if (discoveredJourneyCount >= 1 || discoveredIds.length >= 1) {
      unlocked.add('first-discovery');
    }
    if (discoveredIds.length >= 10) {
      unlocked.add('wildlife-explorer');
    }
    if (OCEAN_JOURNEY_IDS.every((id) => discoveredIds.includes(id))) {
      unlocked.add('ocean-guardian');
    }
    if (FOREST_JOURNEY_IDS.every((id) => discoveredIds.includes(id))) {
      unlocked.add('forest-protector');
    }
    if (discoveredIds.length >= 20 && completedActions.length >= 10) {
      unlocked.add('nature-champion');
    }
    return unlocked;
  }, [discoveredIds, discoveredJourneyCount, completedActions]);

  return {
    discoveredIds,
    discoveredJourneyCount,
    totalJourneyCount: JOURNEY_SPECIES.length,
    completedActions,
    language,
    setLanguage,
    markDiscovered,
    toggleAction,
    resetProgress,
    unlockedAchievements,
  };
}

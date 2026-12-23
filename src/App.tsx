import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { TRANSLATIONS } from './data/translations';
import { useWildProgress } from './hooks/useWildProgress';
import { Species } from './types/wildlife';
import { AmbienceMode, soundEngine } from './utils/soundEngine';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveJourney } from './components/InteractiveJourney';
import { EndangeredAnimationStage } from './components/EndangeredAnimationStage';
import { AnimalArchive } from './components/AnimalArchive';
import { ThreatsExplorer } from './components/ThreatsExplorer';
import { IUCNExplorer } from './components/IUCNExplorer';
import { TakeActionSection } from './components/TakeActionSection';
import { ProgressDashboard } from './components/ProgressDashboard';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { BreakingNewsTicker } from './components/BreakingNewsTicker';
import { AnimalDetailModal } from './components/AnimalDetailModal';

export default function App() {
  const {
    discoveredIds,
    discoveredJourneyCount,
    totalJourneyCount,
    completedActions,
    language,
    setLanguage,
    markDiscovered,
    toggleAction,
    resetProgress,
    unlockedAchievements,
  } = useWildProgress();

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [ambienceMode, setAmbienceMode] = useState<AmbienceMode>('forest');
  const [activeProfileSpecies, setActiveProfileSpecies] = useState<Species | null>(null);

  const t = TRANSLATIONS[language];

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  }, []);

  const handleSelectAmbience = useCallback((mode: AmbienceMode) => {
    setAmbienceMode(mode);
    soundEngine.startAmbience(mode);
    setSoundEnabled(true);
  }, []);

  const handleBiomeAmbienceSuggest = useCallback(
    (mode: AmbienceMode) => {
      if (soundEnabled && ambienceMode !== mode) {
        setAmbienceMode(mode);
        soundEngine.setMode(mode);
      }
    },
    [soundEnabled, ambienceMode]
  );

  const handleDiscoverSpecies = useCallback(
    (species: Species) => {
      markDiscovered(species.id);
    },
    [markDiscovered]
  );

  const handleOpenProgress = useCallback(() => {
    const el = document.getElementById('progress-dashboard');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09251F] text-[#F5F0E6]">
        <Header
          t={t}
          language={language}
          onLanguageChange={setLanguage}
          soundEnabled={soundEnabled}
          ambienceMode={ambienceMode}
          onToggleSound={handleToggleSound}
          onSelectAmbience={handleSelectAmbience}
          discoveredCount={discoveredJourneyCount}
          totalJourneyCount={totalJourneyCount}
          onOpenProgress={handleOpenProgress}
        />

        <main>
          <HeroSection
            t={t}
            discoveredCount={discoveredJourneyCount}
            totalJourneyCount={totalJourneyCount}
          />

          <InteractiveJourney
            t={t}
            discoveredIds={discoveredIds}
            onDiscoverSpecies={handleDiscoverSpecies}
            onOpenFullProfile={(sp) => setActiveProfileSpecies(sp)}
            soundEnabled={soundEnabled}
            onBiomeAmbienceSuggest={handleBiomeAmbienceSuggest}
          />

          <EndangeredAnimationStage
            t={t}
            onSelectSpecies={(sp) => setActiveProfileSpecies(sp)}
          />

          <AnimalArchive
            t={t}
            onSelectSpecies={(sp) => setActiveProfileSpecies(sp)}
            discoveredIds={discoveredIds}
          />

          <ThreatsExplorer
            t={t}
            onSelectSpecies={(sp) => setActiveProfileSpecies(sp)}
          />

          <IUCNExplorer
            t={t}
            onSelectSpecies={(sp) => setActiveProfileSpecies(sp)}
          />

          <TakeActionSection
            t={t}
            completedActions={completedActions}
            onToggleAction={toggleAction}
            onResetProgress={resetProgress}
          />

          <ProgressDashboard
            t={t}
            discoveredJourneyCount={discoveredJourneyCount}
            totalJourneyCount={totalJourneyCount}
            completedActionsCount={completedActions.length}
            unlockedAchievements={unlockedAchievements}
          />

          <AboutSection t={t} />
        </main>

        <Footer t={t} />

        <BreakingNewsTicker
          t={t}
          onSelectSpecies={(sp) => setActiveProfileSpecies(sp)}
        />

        <AnimalDetailModal
          species={activeProfileSpecies}
          onClose={() => setActiveProfileSpecies(null)}
          onSelectSpecies={(sp) => setActiveProfileSpecies(sp)}
          discoveredIds={discoveredIds}
          onDiscoverSpecies={handleDiscoverSpecies}
        />
      </div>
    </MotionConfig>
  );
}

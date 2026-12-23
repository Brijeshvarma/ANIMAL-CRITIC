import React from 'react';
import { Award, Compass, Droplets, Lock, ShieldCheck, Trees } from 'lucide-react';
import { ACHIEVEMENTS, TAKE_ACTION_ITEMS } from '../data/conservationData';
import { TranslationBundle } from '../data/translations';

interface ProgressDashboardProps {
  t: TranslationBundle;
  discoveredJourneyCount: number;
  totalJourneyCount: number;
  completedActionsCount: number;
  unlockedAchievements: Set<string>;
}

function getBadgeIcon(id: string, unlocked: boolean) {
  const cls = `w-6 h-6 ${unlocked ? 'text-[#E2B783]' : 'text-[#F5F0E6]/30'}`;
  switch (id) {
    case 'first-discovery': return <Compass className={cls} />;
    case 'wildlife-explorer': return <Award className={cls} />;
    case 'ocean-guardian': return <Droplets className={cls} />;
    case 'forest-protector': return <Trees className={cls} />;
    default: return <ShieldCheck className={cls} />;
  }
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  t,
  discoveredJourneyCount,
  totalJourneyCount,
  completedActionsCount,
  unlockedAchievements,
}) => {
  const remaining = Math.max(0, totalJourneyCount - discoveredJourneyCount);
  const discoveryPct = Math.round((discoveredJourneyCount / totalJourneyCount) * 100);
  const totalActions = TAKE_ACTION_ITEMS.length;
  const actionPct = Math.round((completedActionsCount / totalActions) * 100);

  return (
    <section id="progress-dashboard" className="py-20 bg-[#09251F] text-[#F5F0E6] border-t border-[#F5F0E6]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div>
          <p className="text-xs tracking-[0.24em] uppercase text-[#967451] font-semibold">
            {t.progress.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white mt-2">
            {t.progress.title}
          </h2>
        </div>

        {/* 4 Summary Metrics */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 rounded-lg bg-[#163D32]/50 border border-[#F5F0E6]/12">
            <span className="text-xs uppercase tracking-wider text-[#F5F0E6]/65">
              {t.progress.discovered}
            </span>
            <p className="font-mono-data text-3xl sm:text-4xl font-semibold text-white mt-2">
              {discoveredJourneyCount}
              <span className="text-lg text-[#F5F0E6]/50"> / {totalJourneyCount}</span>
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#163D32]/50 border border-[#F5F0E6]/12">
            <span className="text-xs uppercase tracking-wider text-[#F5F0E6]/65">
              {t.progress.remaining}
            </span>
            <p className="font-mono-data text-3xl sm:text-4xl font-semibold text-white mt-2">
              {remaining}
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#163D32]/50 border border-[#F5F0E6]/12">
            <span className="text-xs uppercase tracking-wider text-[#F5F0E6]/65">
              {t.progress.actionsDone}
            </span>
            <p className="font-mono-data text-3xl sm:text-4xl font-semibold text-white mt-2">
              {completedActionsCount}
              <span className="text-lg text-[#F5F0E6]/50"> / {totalActions}</span>
            </p>
            <div className="mt-3 h-1.5 w-full bg-[#09251F] rounded-full overflow-hidden">
              <div className="h-full bg-[#317D91] transition-all" style={{ width: `${actionPct}%` }} />
            </div>
          </div>

          <div className="p-6 rounded-lg bg-[#163D32]/50 border border-[#F5F0E6]/12">
            <span className="text-xs uppercase tracking-wider text-[#F5F0E6]/65">
              {t.progress.discoveryRate}
            </span>
            <p className="font-mono-data text-3xl sm:text-4xl font-semibold text-[#E2B783] mt-2">
              {discoveryPct}%
            </p>
            <div className="mt-3 h-1.5 w-full bg-[#09251F] rounded-full overflow-hidden">
              <div className="h-full bg-[#967451] transition-all" style={{ width: `${discoveryPct}%` }} />
            </div>
          </div>
        </div>

        {/* 5 Achievement Badges */}
        <div className="mt-10">
          <h3 className="font-display text-2xl font-semibold text-white mb-4">
            {t.progress.badgesTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ACHIEVEMENTS.map((badge) => {
              const unlocked = unlockedAchievements.has(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`p-5 rounded-lg border transition-all flex flex-col justify-between ${
                    unlocked
                      ? 'bg-[#163D32] border-[#967451] shadow-lg'
                      : 'bg-[#0c2d25] border-[#F5F0E6]/10 opacity-75'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      {getBadgeIcon(badge.id, unlocked)}
                      <span
                        className={`text-[10px] font-mono-data uppercase tracking-wider px-2 py-0.5 rounded ${
                          unlocked
                            ? 'bg-[#967451] text-white'
                            : 'bg-[#09251F] text-[#F5F0E6]/60 inline-flex items-center gap-1'
                        }`}
                      >
                        {!unlocked && <Lock className="w-2.5 h-2.5" />}
                        {unlocked ? t.progress.unlocked : t.progress.locked}
                      </span>
                    </div>
                    <h4 className="font-display text-xl font-semibold text-white mt-3">
                      {badge.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#F5F0E6]/80 leading-relaxed">
                      {badge.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#F5F0E6]/10 text-[11px] font-mono-data text-[#E2B783]">
                    {badge.requirementText}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

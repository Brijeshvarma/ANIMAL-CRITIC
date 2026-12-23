import React, { useState } from 'react';
import {
  Binoculars,
  BookOpen,
  Check,
  Compass,
  Droplets,
  FileText,
  HeartHandshake,
  Leaf,
  Recycle,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Trash2,
  Trees,
  Users,
  Waves,
  Zap,
} from 'lucide-react';
import { TAKE_ACTION_ITEMS } from '../data/conservationData';
import { TranslationBundle } from '../data/translations';

interface TakeActionSectionProps {
  t: TranslationBundle;
  completedActions: string[];
  onToggleAction: (id: string) => void;
  onResetProgress: () => void;
}

function getActionIcon(name: string) {
  const props = { className: 'w-4 h-4 shrink-0' };
  switch (name) {
    case 'ShoppingBag': return <ShoppingBag {...props} />;
    case 'Droplets': return <Droplets {...props} />;
    case 'Trees': return <Trees {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Waves': return <Waves {...props} />;
    case 'Recycle': return <Recycle {...props} />;
    case 'Trash2': return <Trash2 {...props} />;
    case 'HeartHandshake': return <HeartHandshake {...props} />;
    case 'BookOpen': return <BookOpen {...props} />;
    case 'Share2': return <Share2 {...props} />;
    case 'Compass': return <Compass {...props} />;
    case 'FileText': return <FileText {...props} />;
    case 'Leaf': return <Leaf {...props} />;
    case 'Users': return <Users {...props} />;
    case 'ShieldCheck': return <ShieldCheck {...props} />;
    case 'Sprout': return <Sprout {...props} />;
    case 'Binoculars': return <Binoculars {...props} />;
    default: return <Sparkles {...props} />;
  }
}

export const TakeActionSection: React.FC<TakeActionSectionProps> = ({
  t,
  completedActions,
  onToggleAction,
  onResetProgress,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const completedCount = completedActions.length;
  const totalCount = TAKE_ACTION_ITEMS.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <section id="take-action" className="py-24 bg-[#163D32] text-[#F5F0E6]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Sanctuary Illustration & Progress Meter */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="text-xs tracking-[0.24em] uppercase text-[#E2B783] font-semibold">
                {t.takeAction.kicker}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white mt-2">
                {t.takeAction.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F5F0E6]/85">
                {t.takeAction.subtitle}
              </p>
            </div>

            {/* Dynamic Sanctuary Illustration that flourishes as actions complete */}
            <div className="rounded-xl overflow-hidden border border-[#F5F0E6]/20 bg-[#09251F] shadow-xl">
              <svg viewBox="0 0 420 260" className="w-full h-auto block" role="img" aria-label="Dynamic wildlife sanctuary growing with your conservation actions">
                <defs>
                  <linearGradient id="sanctuarySky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={completedCount >= 12 ? '#317D91' : '#133128'} />
                    <stop offset="100%" stopColor="#09251F" />
                  </linearGradient>
                </defs>
                <rect width="420" height="260" fill="url(#sanctuarySky)" />

                {/* Sun warms with progress */}
                <circle
                  cx="330"
                  cy="62"
                  r={18 + Math.min(12, completedCount)}
                  fill="#F5F0E6"
                  opacity={0.25 + (completedCount / totalCount) * 0.55}
                />

                {/* Hills */}
                <path d="M0 198 Q120 156 230 190 T420 176 L420 260 L0 260 Z" fill="#163D32" />
                <path d="M0 218 Q160 196 310 218 L420 206 L420 260 L0 260 Z" fill="#0d2e25" />

                {/* River becomes brighter blue */}
                <path
                  d="M190 260 Q210 214 252 192 Q272 214 256 260 Z"
                  fill={completedCount >= 4 ? '#317D91' : '#475569'}
                  opacity="0.85"
                />

                {/* Native Trees appear progressively */}
                {[
                  { x: 54, threshold: 1, scale: 1 },
                  { x: 102, threshold: 3, scale: 0.85 },
                  { x: 148, threshold: 6, scale: 1.05 },
                  { x: 295, threshold: 9, scale: 0.9 },
                  { x: 348, threshold: 12, scale: 1.1 },
                  { x: 386, threshold: 15, scale: 0.8 },
                ].map((tree, i) => (
                  <g
                    key={i}
                    style={{
                      opacity: completedCount >= tree.threshold ? 1 : 0.14,
                      transform: `scale(${completedCount >= tree.threshold ? tree.scale : 0.6})`,
                      transformOrigin: `${tree.x}px 205px`,
                      transition: 'all 0.55s ease',
                    }}
                  >
                    <rect x={tree.x - 3} y="168" width="6" height="36" fill="#967451" />
                    <polygon points={`${tree.x},118 ${tree.x - 24},172 ${tree.x + 24},172`} fill="#1E6B52" />
                    <polygon points={`${tree.x},134 ${tree.x - 19},180 ${tree.x + 19},180`} fill="#277f62" />
                  </g>
                ))}

                {/* Returning Birds */}
                {completedCount >= 5 && (
                  <g stroke="#F5F0E6" strokeWidth="2" fill="none" strokeLinecap="round">
                    <path d="M90 74 Q98 66 106 74 Q114 66 122 74" />
                    <path d="M136 54 Q143 47 150 54 Q157 47 164 54" />
                  </g>
                )}

                {/* Returning Sanctuary Deer */}
                {completedCount >= 10 && (
                  <g fill="#E2B783">
                    <ellipse cx="184" cy="204" rx="14" ry="8" />
                    <rect x="192" y="188" width="5" height="16" rx="2" />
                    <circle cx="197" cy="186" r="5" />
                    <rect x="174" y="210" width="3" height="12" />
                    <rect x="190" y="210" width="3" height="12" />
                  </g>
                )}

                {/* Wildflowers at full bloom */}
                {completedCount >= 14 && (
                  <g>
                    {[40, 82, 128, 316, 365].map((fx, i) => (
                      <circle key={i} cx={fx} cy="232" r="3.5" fill="#E2B783" />
                    ))}
                  </g>
                )}
              </svg>

              <div className="p-5 bg-[#09251F] border-t border-[#F5F0E6]/10">
                <div className="flex items-center justify-between text-xs font-mono-data">
                  <span className="text-white font-semibold">
                    {t.takeAction.impactLabel}: {completedCount} / {totalCount}{' '}
                    {t.takeAction.actionsCompleted}
                  </span>
                  <span className="text-[#E2B783]">{pct}%</span>
                </div>
                <div className="mt-2.5 h-2 w-full bg-[#163D32] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#967451] transition-all duration-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {/* Reset Progress Trigger */}
                <div className="mt-4 flex items-center justify-end">
                  {!confirmOpen ? (
                    <button
                      type="button"
                      onClick={() => setConfirmOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#F5F0E6]/65 hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {t.takeAction.resetProgress}
                    </button>
                  ) : (
                    <div className="w-full p-3 rounded bg-[#163D32] border border-[#F5F0E6]/20 text-xs space-y-2">
                      <p className="text-[#F5F0E6]">{t.takeAction.resetConfirm}</p>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmOpen(false)}
                          className="px-3 py-1.5 rounded bg-[#09251F] text-white cursor-pointer"
                        >
                          {t.takeAction.cancel}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onResetProgress();
                            setConfirmOpen(false);
                          }}
                          className="px-3 py-1.5 rounded bg-[#8B3A3A] text-white font-semibold cursor-pointer"
                        >
                          {t.takeAction.confirmReset}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right 18 Action Checklist */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {TAKE_ACTION_ITEMS.map((item, idx) => {
              const checked = completedActions.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleAction(item.id)}
                  aria-pressed={checked}
                  className={`text-left p-4 rounded-lg border transition-all flex items-start gap-3.5 cursor-pointer ${
                    checked
                      ? 'bg-[#09251F] border-[#967451] shadow-md'
                      : 'bg-[#0d2f26]/80 border-[#F5F0E6]/12 hover:border-[#F5F0E6]/35'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                      checked
                        ? 'bg-[#967451] border-[#967451] text-white'
                        : 'border-[#F5F0E6]/35 bg-transparent'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[#E2B783]">
                      {getActionIcon(item.iconName)}
                      <span className="text-[11px] font-mono-data opacity-75">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-white mt-1.5">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#F5F0E6]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

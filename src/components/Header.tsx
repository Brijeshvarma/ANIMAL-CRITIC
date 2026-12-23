import React, { useState } from 'react';
import { Globe, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { TranslationBundle } from '../data/translations';
import { Language } from '../types/wildlife';
import { AmbienceMode } from '../utils/soundEngine';

interface HeaderProps {
  t: TranslationBundle;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  soundEnabled: boolean;
  ambienceMode: AmbienceMode;
  onToggleSound: () => void;
  onSelectAmbience: (mode: AmbienceMode) => void;
  discoveredCount: number;
  totalJourneyCount: number;
  onOpenProgress: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  t,
  language,
  onLanguageChange,
  soundEnabled,
  ambienceMode,
  onToggleSound,
  onSelectAmbience,
  discoveredCount,
  totalJourneyCount,
  onOpenProgress,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundMenuOpen, setSoundMenuOpen] = useState(false);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#explore', label: t.nav.explore },
    { href: '#archive', label: t.nav.archive },
    { href: '#conservation', label: t.nav.conservation },
    { href: '#take-action', label: t.nav.takeAction },
    { href: '#about', label: t.nav.about },
  ];

  const ambienceOptions: { id: AmbienceMode; label: string }[] = [
    { id: 'forest', label: 'Forest Canopy' },
    { id: 'ocean', label: 'Pelagic Ocean' },
    { id: 'arctic', label: 'Arctic Wind' },
    { id: 'savanna', label: 'Savanna Dusk' },
    { id: 'birds', label: 'Dawn Chorus' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#09251F]/88 backdrop-blur-md border-b border-[#F5F0E6]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F5F0E6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#967451]"
        >
          {t.brandName}
        </a>

        {/* Zone 2: Clean single-line navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#F5F0E6]/80" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#967451] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language, Sound & Progress Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Selector */}
          <div className="hidden sm:flex items-center gap-1.5 border border-[#F5F0E6]/15 rounded-md px-2 py-1 bg-[#163D32]/50">
            <Globe className="w-3.5 h-3.5 text-[#967451]" aria-hidden="true" />
            <label htmlFor="lang-select" className="sr-only">
              {t.controls.language}
            </label>
            <select
              id="lang-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-xs font-medium text-[#F5F0E6] focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-[#09251F] text-[#F5F0E6]">
                EN
              </option>
              <option value="te" className="bg-[#09251F] text-[#F5F0E6]">
                తెలుగు
              </option>
              <option value="hi" className="bg-[#09251F] text-[#F5F0E6]">
                हिन्दी
              </option>
            </select>
          </div>

          {/* Sound Control + Ambience Picker */}
          <div className="relative">
            <div className="flex items-center">
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-l-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  soundEnabled
                    ? 'bg-[#317D91] border-[#317D91] text-white'
                    : 'bg-[#163D32]/60 border-[#F5F0E6]/15 text-[#F5F0E6]/85 hover:bg-[#163D32]'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="hidden md:inline">
                  {soundEnabled ? t.controls.soundOn : t.controls.soundOff}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSoundMenuOpen((v) => !v)}
                aria-label="Choose ambient soundscape"
                className="px-1.5 py-1.5 text-xs rounded-r-md border border-l-0 border-[#F5F0E6]/15 bg-[#163D32]/60 text-[#F5F0E6]/80 hover:text-white cursor-pointer"
              >
                ▾
              </button>
            </div>

            {soundMenuOpen && (
              <div
                className="absolute right-0 mt-2 w-44 rounded-lg bg-[#09251F] border border-[#F5F0E6]/15 shadow-xl py-1.5 z-50"
                onMouseLeave={() => setSoundMenuOpen(false)}
              >
                {ambienceOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onSelectAmbience(opt.id);
                      setSoundMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between cursor-pointer ${
                      ambienceMode === opt.id
                        ? 'text-white bg-[#163D32]'
                        : 'text-[#F5F0E6]/80 hover:bg-[#163D32]/50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {ambienceMode === opt.id && <span className="text-[#967451]">●</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Primary Compact Progress Action */}
          <button
            type="button"
            onClick={onOpenProgress}
            className="px-3 py-1.5 rounded-md bg-[#967451] hover:bg-[#a9855f] text-white text-xs font-medium font-mono-data transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title={t.progress.title}
          >
            {discoveredCount}/{totalJourneyCount}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-md text-[#F5F0E6] hover:bg-[#163D32] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#09251F] border-t border-[#F5F0E6]/10 px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#F5F0E6] hover:text-[#967451] py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#F5F0E6]/10 flex items-center justify-between">
            <span className="text-xs text-[#F5F0E6]/70">{t.controls.language}</span>
            <div className="flex items-center gap-2">
              {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2.5 py-1 text-xs rounded border cursor-pointer ${
                    language === lang
                      ? 'bg-[#967451] border-[#967451] text-white'
                      : 'border-[#F5F0E6]/20 text-[#F5F0E6]/80'
                  }`}
                >
                  {lang === 'en' ? 'English' : lang === 'te' ? 'తెలుగు' : 'हिन्दी'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

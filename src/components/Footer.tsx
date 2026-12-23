import React, { useState } from 'react';
import { Globe, Mail, MapPin, X } from 'lucide-react';
import { TranslationBundle } from '../data/translations';

interface FooterProps {
  t: TranslationBundle;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#071d18] text-[#F5F0E6] border-t border-[#F5F0E6]/10 pb-16 pt-16">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F5F0E6]/10">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-display text-3xl font-semibold tracking-[0.14em] text-white">
              {t.brandName}
            </div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#967451]">
              {t.tagline}
            </p>
            <p className="text-sm text-[#F5F0E6]/75 leading-relaxed max-w-md">
              {t.footer.mission}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm text-[#F5F0E6]/80">
              <li>
                <a href="#explore" className="hover:text-white transition-colors">
                  {t.nav.explore}
                </a>
              </li>
              <li>
                <a href="#archive" className="hover:text-white transition-colors">
                  {t.nav.archive}
                </a>
              </li>
              <li>
                <a href="#conservation" className="hover:text-white transition-colors">
                  {t.nav.conservation}
                </a>
              </li>
              <li>
                <a href="#take-action" className="hover:text-white transition-colors">
                  {t.nav.takeAction}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
              {t.footer.contact}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F0E6]/80">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#967451] shrink-0" />
                <a href="mailto:curators@wildearth.org" className="hover:text-white">
                  curators@wildearth.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#967451] shrink-0" />
                <span>Global Conservation Archive</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#967451] shrink-0" />
                <a
                  href="https://www.iucnredlist.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  IUCN Red List Partner Data
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Social Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#967451] font-semibold">
              {t.footer.legal}
            </h3>
            <ul className="space-y-2 text-sm text-[#F5F0E6]/80">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.footer.terms}
                </button>
              </li>
              <li className="pt-2 flex items-center gap-3 text-xs">
                <a
                  href="https://www.worldwildlife.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2B783]"
                >
                  WWF
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.cbd.int/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2B783]"
                >
                  CBD
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.nationalgeographic.com/animals"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2B783]"
                >
                  NatGeo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F0E6]/65">
          <p>{t.footer.copyright}</p>
          <p className="text-[#E2B783] font-medium">{t.footer.madeWithLove}</p>
        </div>
      </div>

      {/* Privacy & Terms Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-w-lg w-full rounded-xl bg-[#09251F] border border-[#F5F0E6]/20 p-6 sm:p-8 text-[#F5F0E6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#F5F0E6]/15">
              <h3 className="font-display text-2xl font-semibold text-white">
                {legalModal === 'privacy' ? t.footer.privacy : t.footer.terms}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded bg-[#163D32] text-white cursor-pointer"
                aria-label="Close legal notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#F5F0E6]/85 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    WILD EARTH operates without user registration or invasive tracking. Your
                    discovered species, completed conservation actions, language preference, and
                    unlocked badges are stored strictly locally in your browser’s{' '}
                    <code>localStorage</code>.
                  </p>
                  <p>
                    No personal data is transmitted to external advertising networks, and you can
                    clear all locally saved progress anytime from the Take Action section.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All species assessments, conservation statuses, and population summaries are
                    presented for educational and conservation awareness purposes, citing verified
                    records from the IUCN Red List, WWF, National Geographic, and national
                    wildlife agencies.
                  </p>
                  <p>
                    All museum biome murals, vector specimen plates, and synthesized Web Audio
                    soundscapes in WILD EARTH are original creations for this exhibition.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

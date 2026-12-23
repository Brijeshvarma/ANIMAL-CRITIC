import React from 'react';
import { motion } from 'framer-motion';
import { BIOMES } from '../data/conservationData';
import { TranslationBundle } from '../data/translations';

interface AboutSectionProps {
  t: TranslationBundle;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  const forestImage = BIOMES[1].imageUrl;
  const oceanImage = BIOMES[5].imageUrl;

  const pillars = [
    {
      num: '01',
      title: t.about.whyBiodiversityTitle,
      body: t.about.whyBiodiversityBody,
    },
    {
      num: '02',
      title: t.about.whyConservationTitle,
      body: t.about.whyConservationBody,
    },
    {
      num: '03',
      title: t.about.missionTitle,
      body: t.about.missionBody,
    },
    {
      num: '04',
      title: t.about.educationTitle,
      body: t.about.educationBody,
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#F5F0E6] text-[#09251F]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Storytelling Pair */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-xl overflow-hidden border border-[#09251F]/15 shadow-lg aspect-[4/5]"
            >
              <img
                src={forestImage}
                alt="Misty Asian mountain and bamboo sanctuary ecosystem"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-xl overflow-hidden border border-[#09251F]/15 shadow-lg aspect-[4/5] sm:mt-8"
            >
              <img
                src={oceanImage}
                alt="Sunlit deep pelagic kelp forest ecosystem"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right Curatorial Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs tracking-[0.24em] uppercase text-[#967451] font-semibold">
                {t.about.kicker}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#09251F] mt-2 text-balance">
                {t.about.title}
              </h2>
              <p className="mt-4 text-base text-[#09251F]/85 leading-relaxed">
                {t.about.lead}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#09251F]/15">
              {pillars.map((pillar) => (
                <div key={pillar.num} className="space-y-2">
                  <span className="text-xs font-mono-data text-[#967451] font-semibold">
                    {pillar.num}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#09251F]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#09251F]/80 leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { sponsors, getSponsorsByTier } from '@/data/sponsors';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function SponsorsPage() {
  const { t, language } = useLanguage();

  const mainSponsors = getSponsorsByTier('main');
  const goldSponsors = getSponsorsByTier('gold');
  const silverSponsors = getSponsorsByTier('silver');
  const partners = getSponsorsByTier('partner');

  return (
    <div className="min-h-screen bg-club-gray">
      {/* Hero */}
      <div className="bg-club-black py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">{t.pages.sponsors}</h1>
          <p className="text-gray-400">شركاء نجاحنا · Partners of Our Success</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Main Sponsor */}
        <section>
          <h2 className="text-2xl font-black text-club-black mb-6 text-center flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-club-red/20" />
            <span className="flex items-center gap-2">
              👑 {t.sections.mainSponsor}
            </span>
            <span className="h-px flex-1 bg-club-red/20" />
          </h2>
          <div className="flex justify-center">
            {mainSponsors.map((sponsor, i) => (
              <motion.div
                key={sponsor.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-2xl p-10 shadow-xl hover:shadow-2xl transition-all hover:scale-105 cursor-pointer min-w-64 text-center"
                style={{ backgroundColor: sponsor.bgColor, color: sponsor.textColor }}
              >
                <p className="text-4xl font-black mb-2">{language === 'ar' ? sponsor.nameAr : sponsor.name}</p>
                <p className="text-sm opacity-70">{language === 'ar' ? sponsor.industryAr : sponsor.industry}</p>
                <div className="mt-3 inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold">
                  Main Sponsor
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gold Sponsors */}
        <section>
          <h2 className="text-2xl font-black text-club-black mb-6 text-center flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-yellow-400/30" />
            <span className="flex items-center gap-2">
              🥇 {t.sections.goldSponsors}
            </span>
            <span className="h-px flex-1 bg-yellow-400/30" />
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {goldSponsors.map((sponsor, i) => (
              <motion.div
                key={sponsor.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:scale-105 cursor-pointer text-center border-2 border-yellow-400/20 hover:border-yellow-400/50"
                style={{ backgroundColor: sponsor.bgColor, color: sponsor.textColor }}
              >
                <p className="text-xl font-black mb-1">{language === 'ar' ? sponsor.nameAr : sponsor.name}</p>
                <p className="text-xs opacity-60">{language === 'ar' ? sponsor.industryAr : sponsor.industry}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Silver Sponsors */}
        <section>
          <h2 className="text-2xl font-black text-club-black mb-6 text-center flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-gray-400/30" />
            <span className="flex items-center gap-2">
              🥈 {t.sections.silverSponsors}
            </span>
            <span className="h-px flex-1 bg-gray-400/30" />
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {silverSponsors.map((sponsor, i) => (
              <motion.div
                key={sponsor.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-xl p-5 shadow-sm hover:shadow-md transition-all hover:scale-105 cursor-pointer text-center"
                style={{ backgroundColor: sponsor.bgColor, color: sponsor.textColor }}
              >
                <p className="text-base font-black mb-1">{language === 'ar' ? sponsor.nameAr : sponsor.name}</p>
                <p className="text-xs opacity-60">{language === 'ar' ? sponsor.industryAr : sponsor.industry}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Official Partners */}
        <section>
          <h2 className="text-2xl font-black text-club-black mb-6 text-center flex items-center justify-center gap-3">
            <span className="h-px flex-1 bg-blue-400/30" />
            <span className="flex items-center gap-2">
              🤝 {t.sections.officialPartners}
            </span>
            <span className="h-px flex-1 bg-blue-400/30" />
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {partners.map((sponsor, i) => (
              <motion.div
                key={sponsor.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-xl p-4 shadow-sm hover:shadow-md transition-all hover:scale-105 cursor-pointer text-center"
                style={{ backgroundColor: sponsor.bgColor, color: sponsor.textColor }}
              >
                <p className="text-sm font-black mb-1">{language === 'ar' ? sponsor.nameAr : sponsor.name}</p>
                <p className="text-xs opacity-50">{language === 'ar' ? sponsor.industryAr : sponsor.industry}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-club-black rounded-2xl p-10 text-center">
          <h2 className="text-3xl font-black text-white mb-4">{t.sections.sponsorshipCTA}</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">{t.sections.sponsorshipCTAText}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="mailto:sponsorship@muharraqclub.com.bh"
              className="px-8 py-3 bg-club-red text-white font-bold rounded-lg hover:bg-club-darkred transition-colors"
            >
              📧 {t.common.contactUs}
            </Link>
            <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-club-black transition-colors">
              {t.common.becomeASponsor}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

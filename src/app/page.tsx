'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { allMatches } from '@/data/schedule';
import { getFeaturedPlayer } from '@/data/teams';
import { sponsors } from '@/data/sponsors';
import { championshipStats } from '@/data/archive';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function HomePage() {
  const { t, language } = useLanguage();

  const recentResults = allMatches
    .filter(m => m.result !== 'upcoming' && m.sport === 'football' && m.level === 'first')
    .slice(0, 3);

  const upcomingMatches = allMatches
    .filter(m => m.result === 'upcoming' && m.sport === 'football' && m.level === 'first')
    .slice(0, 3);

  const featuredPlayer = getFeaturedPlayer();
  const mainSponsors = sponsors.filter(s => s.tier === 'main' || s.tier === 'gold').slice(0, 5);

  const stats = [
    { value: championshipStats.total, label: t.stats.championships, icon: '🏆' },
    { value: new Date().getFullYear() - championshipStats.firstYear, label: t.stats.yearsHistory, icon: '📅' },
    { value: 3, label: t.stats.sportsCovered, icon: '⚽' },
    { value: 250, label: t.stats.players, icon: '👥' },
  ];

  const resultColor = (result: string) => {
    if (result === 'win') return 'bg-green-600';
    if (result === 'loss') return 'bg-red-600';
    if (result === 'draw') return 'bg-yellow-600';
    return 'bg-blue-600';
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-club-black">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-club-red/20 via-club-black to-club-black" />
          <div
            className="absolute top-0 right-0 w-1/2 h-full opacity-10"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, #CC0000 0, #CC0000 1px, transparent 0, transparent 50%)',
              backgroundSize: '20px 20px',
            }}
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-3 bg-club-red/20 border border-club-red/40 rounded-full px-6 py-2 mb-6">
              <span className="text-club-red text-sm font-bold uppercase tracking-widest">Est. 1941</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-6xl sm:text-8xl font-black text-white mb-2 tracking-tight"
          >
            {language === 'ar' ? 'نادي المحرق' : 'MUHARRAQ'}
          </motion.h1>
          {language === 'en' && (
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-tight"
            >
              CLUB
            </motion.h2>
          )}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-3"
          >
            <span className="text-3xl sm:text-5xl font-black text-club-red">العريس</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-gray-400 text-lg sm:text-xl mb-10"
          >
            {t.hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/schedule"
              className="px-8 py-3 bg-club-red text-white font-bold rounded-lg hover:bg-club-darkred transition-colors text-lg"
            >
              {t.hero.ctaMatches}
            </Link>
            <Link
              href="/teams"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-club-black transition-colors text-lg"
            >
              {t.hero.ctaTeam}
            </Link>
          </motion.div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-club-red/90 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center text-white">
                <p className="text-2xl font-black">{stat.value}+</p>
                <p className="text-xs font-medium opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Results */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-club-black">{t.sections.latestResults}</h2>
          <Link href="/schedule" className="text-club-red font-semibold hover:underline text-sm">
            {t.common.viewAll} →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {recentResults.map((match, i) => (
            <motion.div
              key={match.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-club-black rounded-xl overflow-hidden shadow-lg"
            >
              <div className={`${resultColor(match.result)} px-4 py-1.5 text-white text-xs font-bold uppercase`}>
                {match.result === 'win' ? '✓ Win' : match.result === 'draw' ? '= Draw' : '✗ Loss'} · {language === 'ar' ? match.competitionAr : match.competition}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-club-red rounded-full flex items-center justify-center text-white font-black text-xs mb-1">MC</div>
                    <p className="text-white text-xs font-bold">المحرق</p>
                  </div>
                  <div className="text-center">
                    <p className="text-white text-3xl font-black">
                      {match.muharraqScore} – {match.opponentScore}
                    </p>
                    <p className="text-gray-500 text-xs">{match.date}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 font-black text-xs mb-1">OPP</div>
                    <p className="text-white text-xs font-bold">{language === 'ar' ? match.opponentAr : match.opponent}</p>
                  </div>
                </div>
                <p className="text-gray-500 text-xs text-center">{language === 'ar' ? match.venueAr : match.venue}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="py-16 px-4 bg-club-gray">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black text-club-black">{t.sections.upcomingMatches}</h2>
            <Link href="/schedule" className="text-club-red font-semibold hover:underline text-sm">
              {t.common.viewAll} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {upcomingMatches.map((match, i) => (
              <motion.div
                key={match.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
              >
                <div className="bg-club-black px-4 py-2 text-white text-xs font-bold flex justify-between">
                  <span>{language === 'ar' ? match.competitionAr : match.competition}</span>
                  <span className="text-club-red">{language === 'ar' ? (match.location === 'home' ? t.common.home : t.common.away) : (match.location === 'home' ? 'Home' : 'Away')}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-club-red rounded-full flex items-center justify-center text-white font-black text-xs mb-1">MC</div>
                      <p className="text-club-black text-xs font-bold">المحرق</p>
                    </div>
                    <div className="text-center">
                      <p className="text-club-black text-2xl font-black">{t.common.vs}</p>
                      <div className="bg-blue-100 rounded px-2 py-0.5 mt-1">
                        <p className="text-blue-700 text-xs font-bold">{match.time}</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-black text-xs mb-1">OPP</div>
                      <p className="text-club-black text-xs font-bold">{language === 'ar' ? match.opponentAr : match.opponent}</p>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 pt-3 text-center">
                    <p className="text-gray-500 text-xs">📅 {match.date} · 📍 {language === 'ar' ? match.venueAr : match.venue}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Player */}
      <section className="py-16 px-4 bg-club-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-8 text-center">{t.sections.featuredPlayer}</h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-gradient-to-br from-club-red/20 to-club-black border border-club-red/30 rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6 p-8">
              <div
                className="w-32 h-32 rounded-full flex items-center justify-center text-white font-black text-3xl shrink-0 border-4 border-club-red"
                style={{ backgroundColor: featuredPlayer.bgColor }}
              >
                {featuredPlayer.jerseyNumber}
              </div>
              <div className="text-center sm:text-left">
                <p className="text-club-red text-sm font-bold uppercase tracking-widest mb-1">{language === 'ar' ? featuredPlayer.positionAr : featuredPlayer.position}</p>
                <h3 className="text-white text-3xl font-black mb-1">{language === 'ar' ? featuredPlayer.nameAr : featuredPlayer.name}</h3>
                <p className="text-gray-400 mb-4">{language === 'ar' ? featuredPlayer.nationalityAr : featuredPlayer.nationality} · Age {featuredPlayer.age}</p>
                <div className="flex gap-6 justify-center sm:justify-start">
                  <div className="text-center">
                    <p className="text-white text-2xl font-black">{featuredPlayer.goals}</p>
                    <p className="text-gray-500 text-xs">{t.common.goals}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-white text-2xl font-black">{featuredPlayer.assists}</p>
                    <p className="text-gray-500 text-xs">{t.common.assists}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-white text-2xl font-black">{featuredPlayer.matchesPlayed}</p>
                    <p className="text-gray-500 text-xs">{t.common.matches}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl font-black text-club-black mb-8">{t.sections.ourSponsors}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {mainSponsors.map((sponsor, i) => (
              <motion.div
                key={sponsor.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="px-6 py-3 rounded-lg font-bold text-sm border-2 border-gray-100 hover:border-club-red transition-colors"
                style={{ backgroundColor: sponsor.bgColor, color: sponsor.textColor }}
              >
                {sponsor.name}
              </motion.div>
            ))}
          </div>
          <Link href="/sponsors" className="inline-block mt-6 text-club-red font-semibold hover:underline text-sm">
            {t.common.viewAll} →
          </Link>
        </div>
      </section>
    </div>
  );
}

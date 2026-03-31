'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getMatches } from '@/data/schedule';
import type { Sport, TeamLevel, MatchResult, MatchLocation } from '@/data/schedule';

const sports: { key: Sport; emoji: string }[] = [
  { key: 'football', emoji: '⚽' },
  { key: 'basketball', emoji: '🏀' },
  { key: 'handball', emoji: '🤾' },
];

const levels: TeamLevel[] = ['first', 'u21', 'u18', 'u16'];
const filters = ['all', 'home', 'away', 'result', 'upcoming'] as const;
type FilterType = typeof filters[number];

export default function SchedulePage() {
  const { t, language } = useLanguage();
  const [activeSport, setActiveSport] = useState<Sport>('football');
  const [activeLevel, setActiveLevel] = useState<TeamLevel>('first');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const matches = getMatches(activeSport, activeLevel);

  const filteredMatches = matches.filter(m => {
    if (activeFilter === 'home') return m.location === 'home';
    if (activeFilter === 'away') return m.location === 'away';
    if (activeFilter === 'result') return m.result !== 'upcoming';
    if (activeFilter === 'upcoming') return m.result === 'upcoming';
    return true;
  });

  const resultBadge = (result: MatchResult) => {
    if (result === 'win') return { label: 'W', bg: 'bg-green-500', text: 'text-white' };
    if (result === 'loss') return { label: 'L', bg: 'bg-red-500', text: 'text-white' };
    if (result === 'draw') return { label: 'D', bg: 'bg-yellow-500', text: 'text-white' };
    return { label: '?', bg: 'bg-blue-500', text: 'text-white' };
  };

  const levelLabel = (level: TeamLevel) => {
    return t.levels[level];
  };

  return (
    <div className="min-h-screen bg-club-gray">
      {/* Hero Banner */}
      <div className="bg-club-black py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-2">{t.pages.schedule}</h1>
          <p className="text-gray-400">جدول المباريات الكامل · All Fixtures & Results</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Sport Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {sports.map(({ key, emoji }) => (
            <button
              key={key}
              onClick={() => { setActiveSport(key); setActiveLevel('first'); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm transition-all ${
                activeSport === key
                  ? 'bg-club-red text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>{emoji}</span>
              {t.sports[key]}
            </button>
          ))}
        </div>

        {/* Level Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {levels.map(level => (
            <button
              key={level}
              onClick={() => setActiveLevel(level)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                activeLevel === level
                  ? 'bg-club-black text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {levelLabel(level)}
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl p-4 mb-6 flex flex-wrap gap-2 items-center">
          <span className="text-gray-600 text-sm font-semibold mr-2">{t.common.filter}:</span>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeFilter === filter
                  ? 'bg-club-red text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter === 'all' ? t.common.all
                : filter === 'home' ? t.common.home
                : filter === 'away' ? t.common.away
                : filter === 'result' ? t.common.result
                : t.common.upcoming}
            </button>
          ))}
          <span className="ml-auto text-gray-400 text-sm">{filteredMatches.length} matches</span>
        </div>

        {/* Match Cards */}
        <div className="space-y-4">
          {filteredMatches.map((match, i) => {
            const badge = resultBadge(match.result);
            const isUpcoming = match.result === 'upcoming';
            return (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex items-stretch">
                  {/* Date strip */}
                  <div className="w-20 bg-club-black flex flex-col items-center justify-center py-4 px-2 shrink-0">
                    <p className="text-white text-xs font-bold">
                      {new Date(match.date).toLocaleDateString('en', { month: 'short' })}
                    </p>
                    <p className="text-white text-2xl font-black leading-none">
                      {new Date(match.date).getDate()}
                    </p>
                    <p className="text-gray-400 text-xs">
                      {new Date(match.date).getFullYear()}
                    </p>
                    <p className="text-club-red text-xs font-bold mt-1">{match.time}</p>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                        {language === 'ar' ? match.competitionAr : match.competition}
                      </span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${match.location === 'home' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {language === 'ar' ? (match.location === 'home' ? t.common.home : t.common.away) : (match.location === 'home' ? 'Home' : 'Away')}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-club-red rounded-full flex items-center justify-center text-white font-black text-xs">MC</div>
                        <span className="font-bold text-sm">المحرق</span>
                      </div>

                      <div className="text-center flex-1">
                        {isUpcoming ? (
                          <span className="text-2xl font-black text-gray-300">vs</span>
                        ) : (
                          <span className="text-2xl font-black text-club-black">
                            {match.muharraqScore} – {match.opponentScore}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">{language === 'ar' ? match.opponentAr : match.opponent}</span>
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-black text-xs">OP</div>
                      </div>
                    </div>

                    <p className="text-gray-400 text-xs mt-2">📍 {language === 'ar' ? match.venueAr : match.venue}</p>
                  </div>

                  {/* Result badge */}
                  <div className="w-14 flex items-center justify-center shrink-0">
                    {isUpcoming ? (
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-600 text-xs font-bold">TBD</span>
                      </div>
                    ) : (
                      <div className={`w-10 h-10 rounded-full ${badge.bg} flex items-center justify-center`}>
                        <span className={`${badge.text} text-lg font-black`}>{badge.label}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredMatches.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🏟️</p>
            <p className="text-lg font-semibold">No matches found</p>
          </div>
        )}
      </div>
    </div>
  );
}

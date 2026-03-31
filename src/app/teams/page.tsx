'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getPlayers, getStaff } from '@/data/teams';
import type { Sport, TeamLevel } from '@/data/teams';

const sports: { key: Sport; emoji: string }[] = [
  { key: 'football', emoji: '⚽' },
  { key: 'basketball', emoji: '🏀' },
  { key: 'handball', emoji: '🤾' },
];

const levels: TeamLevel[] = ['first', 'u21', 'u18', 'u16'];

export default function TeamsPage() {
  const { t, language } = useLanguage();
  const [activeSport, setActiveSport] = useState<Sport>('football');
  const [activeLevel, setActiveLevel] = useState<TeamLevel>('first');

  const players = getPlayers(activeSport, activeLevel);
  const staffList = getStaff(activeSport, activeLevel);

  return (
    <div className="min-h-screen bg-club-gray">
      {/* Hero */}
      <div className="bg-club-black py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-2">{t.pages.teams}</h1>
          <p className="text-gray-400">فرقنا ولاعبونا · Our Teams & Players</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Sport selector */}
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

        {/* Level selector */}
        <div className="flex gap-2 mb-8 flex-wrap">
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
              {t.levels[level]}
            </button>
          ))}
        </div>

        {/* Players Grid */}
        <h2 className="text-2xl font-black text-club-black mb-6">
          {t.sports[activeSport]} · {t.levels[activeLevel]}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-12">
          {players.map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
            >
              {/* Player photo placeholder */}
              <div
                className="h-32 flex items-center justify-center text-white font-black text-4xl relative overflow-hidden"
                style={{ backgroundColor: player.bgColor }}
              >
                <span className="text-5xl opacity-20 absolute">👤</span>
                <span className="text-3xl font-black z-10">#{player.jerseyNumber}</span>
              </div>
              <div className="p-3">
                <p className="font-black text-club-black text-sm leading-tight mb-1 truncate">
                  {language === 'ar' ? player.nameAr : player.name}
                </p>
                <p className="text-club-red text-xs font-bold mb-2">
                  {language === 'ar' ? player.positionAr : player.position}
                </p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>🌍 {language === 'ar' ? player.nationalityAr : player.nationality}</span>
                  <span>Age {player.age}</span>
                </div>
                {player.goals !== undefined && (
                  <div className="mt-2 pt-2 border-t border-gray-100 grid grid-cols-3 gap-1 text-center">
                    <div>
                      <p className="font-black text-club-black text-sm">{player.goals}</p>
                      <p className="text-xs text-gray-400">{t.common.goals}</p>
                    </div>
                    <div>
                      <p className="font-black text-club-black text-sm">{player.assists}</p>
                      <p className="text-xs text-gray-400">{t.common.assists}</p>
                    </div>
                    <div>
                      <p className="font-black text-club-black text-sm">{player.matchesPlayed}</p>
                      <p className="text-xs text-gray-400">{t.common.matches}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coaching Staff */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-black text-club-black mb-6 flex items-center gap-2">
            🎽 Coaching Staff
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {staffList.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-club-gray"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-sm shrink-0"
                  style={{ backgroundColor: member.bgColor }}
                >
                  {(language === 'ar' ? member.nameAr : member.name).charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-club-black text-sm">
                    {language === 'ar' ? member.nameAr : member.name}
                  </p>
                  <p className="text-club-red text-xs font-semibold">
                    {language === 'ar' ? member.roleAr : member.role}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {language === 'ar' ? member.nationalityAr : member.nationality}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

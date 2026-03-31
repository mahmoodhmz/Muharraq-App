'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { championships, championshipStats } from '@/data/archive';
import type { Championship } from '@/data/archive';

type SportFilter = 'all' | 'football' | 'basketball' | 'handball';
type ViewMode = 'grid' | 'timeline';

const sportIcons: Record<string, string> = {
  football: '⚽',
  basketball: '🏀',
  handball: '🤾',
  all: '🏆',
};

const typeColors: Record<string, string> = {
  league: 'bg-purple-100 text-purple-700',
  cup: 'bg-blue-100 text-blue-700',
  super_cup: 'bg-yellow-100 text-yellow-700',
  regional: 'bg-green-100 text-green-700',
  international: 'bg-red-100 text-red-700',
};

export default function ArchivePage() {
  const { t, language } = useLanguage();
  const [sportFilter, setSportFilter] = useState<SportFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');

  const filtered = championships.filter(c => {
    if (sportFilter !== 'all' && c.sport !== sportFilter) return false;
    if (yearFrom && c.year < parseInt(yearFrom)) return false;
    if (yearTo && c.year > parseInt(yearTo)) return false;
    return true;
  }).sort((a, b) => b.year - a.year);

  return (
    <div className="min-h-screen bg-club-gray">
      {/* Hero */}
      <div className="bg-club-black py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-2">{t.archive.title}</h1>
          <p className="text-gray-400">Championship History · تاريخ البطولات</p>
          <div className="flex justify-center gap-8 mt-6">
            <div className="text-center">
              <p className="text-4xl font-black text-club-red">{championshipStats.total}</p>
              <p className="text-gray-400 text-sm">{t.sections.totalChampionships}</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-black text-club-red">{championshipStats.football}</p>
              <p className="text-gray-400 text-sm">{t.sports.football}</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-black text-club-red">{championshipStats.basketball}</p>
              <p className="text-gray-400 text-sm">{t.sports.basketball}</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-black text-club-red">{championshipStats.handball}</p>
              <p className="text-gray-400 text-sm">{t.sports.handball}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter Bar */}
        <div className="bg-white rounded-xl p-4 mb-6 flex flex-wrap gap-3 items-center">
          <div className="flex gap-2 flex-wrap">
            {(['all', 'football', 'basketball', 'handball'] as SportFilter[]).map(sport => (
              <button
                key={sport}
                onClick={() => setSportFilter(sport)}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  sportFilter === sport
                    ? 'bg-club-red text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{sportIcons[sport]}</span>
                {sport === 'all' ? t.common.all : t.sports[sport as keyof typeof t.sports]}
              </button>
            ))}
          </div>

          <div className="flex gap-2 items-center ml-auto flex-wrap">
            <input
              type="number"
              placeholder="From year"
              value={yearFrom}
              onChange={e => setYearFrom(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-28 focus:outline-none focus:border-club-red"
            />
            <input
              type="number"
              placeholder="To year"
              value={yearTo}
              onChange={e => setYearTo(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-28 focus:outline-none focus:border-club-red"
            />
            <div className="flex gap-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'grid' ? 'bg-club-black text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                ⊞ {t.common.grid}
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'timeline' ? 'bg-club-black text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                ≡ {t.common.timeline}
              </button>
            </div>
          </div>
        </div>

        <p className="text-gray-500 text-sm mb-6">{filtered.length} championships found</p>

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((champ, i) => (
              <motion.div
                key={champ.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="bg-club-black p-4 text-center">
                  <span className="text-4xl">{sportIcons[champ.sport]}</span>
                  <div className="text-club-red font-black text-3xl mt-1">{champ.year}</div>
                </div>
                <div className="p-4">
                  <div className={`inline-block px-2 py-0.5 rounded text-xs font-bold mb-2 ${typeColors[champ.type]}`}>
                    {champ.type.replace('_', ' ').toUpperCase()}
                  </div>
                  <p className="font-bold text-club-black text-sm leading-tight mb-1">
                    {language === 'ar' ? champ.competitionAr : champ.competition}
                  </p>
                  <p className="text-gray-500 text-xs">
                    👥 {champ.playerCount} players
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Timeline View */}
        {viewMode === 'timeline' && (
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-club-red/20" />
            <div className="space-y-4">
              {filtered.map((champ, i) => (
                <motion.div
                  key={champ.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex gap-6 items-start"
                >
                  <div className="relative z-10 w-16 h-16 bg-club-red rounded-full flex flex-col items-center justify-center text-white shrink-0 shadow-lg">
                    <span className="text-lg">{sportIcons[champ.sport]}</span>
                    <span className="text-xs font-black leading-none">{champ.year}</span>
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${typeColors[champ.type]}`}>
                        {champ.type.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className="text-gray-400 text-xs">{champ.year}</span>
                    </div>
                    <p className="font-bold text-club-black">
                      🏆 {language === 'ar' ? champ.competitionAr : champ.competition}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      {t.sports[champ.sport as keyof typeof t.sports]} · 👥 {champ.playerCount} players
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🏆</p>
            <p className="text-lg font-semibold">No championships found for selected filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

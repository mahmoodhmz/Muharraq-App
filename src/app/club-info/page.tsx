'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { boardMembers, pastPresidents, honoraryMembers, clubHistory } from '@/data/clubInfo';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function ClubInfoPage() {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-club-gray">
      {/* Hero */}
      <div className="bg-club-black py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-club-red/20 border border-club-red/40 rounded-full px-4 py-1.5 mb-4">
            <span className="text-club-red text-sm font-bold">Est. {clubHistory.founded}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">{t.pages.clubInfo}</h1>
          <p className="text-gray-400">نادي المحرق · {clubHistory.nicknameEn}</p>
          <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-gray-400">
            <span>📍 {language === 'ar' ? clubHistory.locationAr : clubHistory.location}</span>
            <span>🎨 {language === 'ar' ? clubHistory.colorsAr : clubHistory.colors}</span>
            <span>🏅 {language === 'ar' ? clubHistory.nickname : clubHistory.nicknameEn}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* About */}
        <section>
          <h2 className="text-3xl font-black text-club-black mb-6 flex items-center gap-3">
            <span className="w-1 h-8 bg-club-red rounded" />
            {t.sections.aboutClub}
          </h2>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="prose max-w-none">
              {(language === 'ar' ? clubHistory.descriptionAr : clubHistory.description)
                .split('\n\n')
                .map((para, i) => (
                  <p key={i} className="text-gray-700 leading-relaxed mb-4 text-base">
                    {para}
                  </p>
                ))}
            </div>
          </div>
        </section>

        {/* Board of Directors */}
        <section>
          <h2 className="text-3xl font-black text-club-black mb-6 flex items-center gap-3">
            <span className="w-1 h-8 bg-club-red rounded" />
            {t.sections.boardOfDirectors}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {boardMembers.map((member, i) => (
              <motion.div
                key={member.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className="h-28 flex items-center justify-center"
                  style={{ backgroundColor: member.bgColor }}
                >
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white font-black text-3xl">
                      {(language === 'ar' ? member.nameAr : member.name).charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <p className="font-black text-club-black text-base mb-1">
                    {language === 'ar' ? member.nameAr : member.name}
                  </p>
                  <p className="text-club-red font-bold text-sm">
                    {language === 'ar' ? member.titleAr : member.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Past Presidents */}
        <section>
          <h2 className="text-3xl font-black text-club-black mb-6 flex items-center gap-3">
            <span className="w-1 h-8 bg-club-red rounded" />
            {t.sections.pastPresidents}
          </h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-club-black text-white">
                  <th className="px-6 py-4 text-left text-sm font-bold">#</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Name / الاسم</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Period / الفترة</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Duration</th>
                </tr>
              </thead>
              <tbody>
                {[...pastPresidents].reverse().map((president, i) => (
                  <motion.tr
                    key={president.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className={`border-b border-gray-100 hover:bg-club-gray transition-colors ${!president.endYear ? 'bg-club-red/5' : ''}`}
                  >
                    <td className="px-6 py-4 text-gray-500 text-sm">{pastPresidents.length - i}</td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-club-black">
                        {language === 'ar' ? president.nameAr : president.name}
                      </p>
                      {!president.endYear && (
                        <span className="text-xs bg-club-red text-white px-2 py-0.5 rounded-full font-bold">Current</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-semibold">
                      {president.startYear} – {president.endYear || 'Present'}
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {(president.endYear || new Date().getFullYear()) - president.startYear} years
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honorary Members */}
        <section>
          <h2 className="text-3xl font-black text-club-black mb-6 flex items-center gap-3">
            <span className="w-1 h-8 bg-club-red rounded" />
            {t.sections.honoraryMembers}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {honoraryMembers.map((member, i) => (
              <motion.div
                key={member.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex gap-4"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-xl shrink-0"
                  style={{ backgroundColor: member.bgColor }}
                >
                  🏅
                </div>
                <div>
                  <p className="font-black text-club-black text-base mb-1">
                    {language === 'ar' ? member.nameAr : member.name}
                  </p>
                  <p className="text-gray-600 text-sm mb-2">
                    {language === 'ar' ? member.contributionAr : member.contribution}
                  </p>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                    Since {member.year}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

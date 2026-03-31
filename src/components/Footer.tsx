'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import { sponsors } from '@/data/sponsors';

const socialLinks = [
  { icon: FaFacebook, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const { t } = useLanguage();
  const allSponsors = [...sponsors, ...sponsors];

  return (
    <footer className="bg-club-black text-white">
      {/* Sponsor Ticker */}
      <div className="bg-club-red py-2 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap">
          {allSponsors.map((sponsor, i) => (
            <span key={i} className="inline-flex items-center mx-8 text-white font-bold text-sm">
              <span
                className="inline-block w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: sponsor.bgColor === '#CC0000' ? '#FFFFFF' : sponsor.bgColor }}
              />
              {sponsor.name}
            </span>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Club Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-club-red rounded-full flex items-center justify-center text-white font-black border-2 border-white">
                MC
              </div>
              <div>
                <p className="font-black text-lg">نادي المحرق</p>
                <p className="text-red-400 text-sm font-semibold">MUHARRAQ CLUB</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Founded in 1941 · العريس · The Pride of Bahrain
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-club-red rounded-full flex items-center justify-center transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white border-b border-club-red pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: t.nav.home, href: '/' },
                { label: t.nav.schedule, href: '/schedule' },
                { label: t.nav.teams, href: '/teams' },
                { label: t.nav.archive, href: '/archive' },
                { label: t.nav.store, href: '/store' },
                { label: t.nav.clubInfo, href: '/club-info' },
                { label: t.nav.sponsors, href: '/sponsors' },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-400 hover:text-club-red transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-club-red rounded-full" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white border-b border-club-red pb-2">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p>📍 Muharraq Governorate, Kingdom of Bahrain</p>
              <p>📧 info@muharraqclub.com.bh</p>
              <p>📞 +973 1733 XXXX</p>
              <p>🕐 Sat–Thu: 8:00 AM – 10:00 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Muharraq Club · نادي المحرق. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">Est. 1941 · المحرق، البحرين</p>
        </div>
      </div>
    </footer>
  );
}

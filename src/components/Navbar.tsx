import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyProfile';

const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Visi & Misi', href: '#visi-misi' },
  { label: 'Sarana', href: '#sarana' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#beranda"
          className="flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A75C4] rounded-lg"
        >
          <img
            src={COMPANY_INFO.logo}
            alt="Logo CV. Arthamas Graha"
            className="w-8 h-9 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="text-base md:text-lg font-extrabold tracking-tight text-slate-900">
            {COMPANY_INFO.name}
          </span>
        </a>

        {/* Zone 2: Single-line Nav Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#3A75C4] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#3A75C4]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (Direct WhatsApp) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#3A75C4]/40 px-5 py-2 text-sm font-semibold text-[#3A75C4] hover:bg-[#3A75C4] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A75C4]"
          >
            Hubungi Kami
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-[#3A75C4] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block text-center mt-2 rounded-lg bg-[#3A75C4] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2E61A8] transition-colors"
          >
            Hubungi Kami
          </a>
        </div>
      )}
    </header>
  );
};

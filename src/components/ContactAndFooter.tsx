import React from 'react';
import { Mail } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyProfile';

export const ContactAndFooter: React.FC = () => {
  return (
    <footer className="bg-[#3A75C4] text-white pt-14 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Brand & Address Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-xl p-1.5 shadow-sm shrink-0">
                <img
                  src={COMPANY_INFO.logo}
                  alt="Logo CV. Arthamas Graha"
                  className="w-8 h-9 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="text-lg font-extrabold tracking-tight text-white">
                  {COMPANY_INFO.name}
                </div>
                <div className="text-xs text-blue-100">{COMPANY_INFO.tagline}</div>
              </div>
            </div>

            <p className="text-sm text-blue-100 leading-relaxed max-w-xs">
              {COMPANY_INFO.address}
            </p>

            <p className="text-xs text-blue-200 pt-1">
              Copyright © 2018 – 2026 {COMPANY_INFO.name}. All rights reserved.
            </p>
          </div>

          {/* Right 4 Menu Columns (hanya menu & info yang ada di halaman) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="font-bold text-white mb-4">Menu</h3>
              <ul className="space-y-2.5 text-blue-100">
                <li>
                  <a href="#beranda" className="hover:text-white transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#tentang" className="hover:text-white transition-colors">
                    Tentang
                  </a>
                </li>
                <li>
                  <a href="#layanan" className="hover:text-white transition-colors">
                    Layanan
                  </a>
                </li>
                <li>
                  <a href="#portofolio" className="hover:text-white transition-colors">
                    Portofolio
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Profil</h3>
              <ul className="space-y-2.5 text-blue-100">
                <li>
                  <a href="#rekam-jejak" className="hover:text-white transition-colors">
                    Rekam Jejak
                  </a>
                </li>
                <li>
                  <a href="#visi-misi" className="hover:text-white transition-colors">
                    Visi & Misi
                  </a>
                </li>
                <li>
                  <a href="#visi-misi" className="hover:text-white transition-colors">
                    Komitmen
                  </a>
                </li>
                <li>
                  <a href="#sarana" className="hover:text-white transition-colors">
                    Sarana Kerja
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Layanan</h3>
              <ul className="space-y-2.5 text-blue-100">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a href="#layanan" className="hover:text-white transition-colors">
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Kontak</h3>
              <ul className="space-y-2.5 text-blue-100">
                <li>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`WhatsApp ${COMPANY_INFO.phoneDisplay}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.45 18.3h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.88 9.88 0 0 1-1.52-5.23c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.88 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>{COMPANY_INFO.instagram}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                    >
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12Z" />
                    </svg>
                    <span>{COMPANY_INFO.facebook}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 text-center text-xs text-blue-100/90">
          {COMPANY_INFO.name} — {COMPANY_INFO.tagline} · Melayani Wilayah {COMPANY_INFO.serviceArea}
        </div>
      </div>
    </footer>
  );
};

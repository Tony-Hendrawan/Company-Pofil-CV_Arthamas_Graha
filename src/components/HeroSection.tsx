import React, { useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { COMPANY_INFO, HERO_STATS } from '../data/companyProfile';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="beranda" className="px-2 sm:px-4 md:px-6 pt-2 pb-10">
      {/* Bold Blue Outer Frame matching Image 1's iconic framed hero */}
      <div className="max-w-[1360px] mx-auto bg-[#3A75C4] p-3 sm:p-4 md:p-5 rounded-[24px] md:rounded-[32px]">
        <div className="bg-white rounded-[18px] md:rounded-[24px] px-6 py-10 sm:px-10 md:px-14 md:py-14">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <h1 className="text-[clamp(2.25rem,4.1vw,3.75rem)] font-extrabold tracking-tight leading-[1.06] text-slate-900">
                Bangun Hunian Impian Anda
              </h1>

              <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
                Kontraktor perdagangan dan jasa untuk pembangunan rumah, renovasi, desain arsitektur, serta konsultan perijinan PBG/SLF berbasis prinsip syari’ah di Jawa Tengah.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#3A75C4] hover:bg-[#2E61A8] px-6 py-3.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A75C4] focus-visible:ring-offset-2"
                >
                  <span>Konsultasi Proyek</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#portofolio"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 hover:border-[#3A75C4] px-6 py-3.5 text-sm font-semibold text-slate-800 hover:text-[#3A75C4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A75C4] focus-visible:ring-offset-2"
                >
                  Lihat Portofolio
                </a>
              </div>

              {/* Hero Metrics Row */}
              <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums tracking-tight">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] sm:text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Column with Ice-Blue Geometric Backdrop */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              {/* Stacked Ice-Blue rounded backing blocks echoing Image 1's geometric backdrop */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-3 w-[82%] h-[42%] rounded-2xl bg-[#EEF4FC] z-0"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute bottom-4 -right-3 w-[74%] h-[40%] rounded-2xl bg-[#E1ECFA]/80 z-0"
              />

              <div className="relative z-10 w-full">
                {!imgError ? (
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100 aspect-[16/10]">
                    <img
                      src="/assets/pdf/img_97_1280x720.jpg"
                      alt="Desain Arsitektur Kos-Kosan 2 Lantai G Residence oleh CV. Arthamas Graha"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 to-slate-100 aspect-[16/10] flex flex-col items-center justify-center p-6 text-center">
                    <Building2 className="w-10 h-10 text-[#3A75C4] mb-3" />
                    <p className="text-sm font-semibold text-slate-800">
                      Desain & Konstruksi CV. Arthamas Graha
                    </p>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                  <span>G Residence · Desain & Konstruksi 2 Lantai</span>
                  <span>Banyumas & Jawa Tengah</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

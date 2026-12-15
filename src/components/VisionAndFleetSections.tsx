import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import {
  ABOUT_CONTENT,
  COMPANY_INFO,
  FLEET_ASSETS,
  VISION_MISSION,
} from '../data/companyProfile';

export const VisionAndFleetSections: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <>
      {/* Section: Visi, Misi, Komitmen & Struktur Tim */}
      <section
        id="visi-misi"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-16 md:pt-16 md:pb-20 border-t border-slate-200 scroll-mt-20"
      >
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Visi, Misi & Komitmen
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-500">
            Arah strategis dan prinsip kerja syari’ah {COMPANY_INFO.name}.
          </p>
        </div>

        {/* Visi & Misi */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#EEF4FC] border border-[#3A75C4]/15 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3A75C4] mb-3">
              Visi Perusahaan
            </h3>
            <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
              {VISION_MISSION.vision}
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3A75C4] mb-4">
              Misi Perusahaan
            </h3>
            <ul className="space-y-3">
              {VISION_MISSION.missions.map((mission, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#3A75C4] shrink-0 mt-0.5" />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Komitmen langsung di bawah Visi & Misi */}
        <div className="mt-10 bg-[#3A75C4] text-white rounded-[24px] md:rounded-[28px] p-6 sm:p-10 md:p-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            {!failedImages['komitmen'] ? (
              <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-white/20">
                <img
                  src={ABOUT_CONTENT.commitmentImage}
                  alt={ABOUT_CONTENT.commitmentImageAlt}
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed('komitmen')}
                />
              </div>
            ) : (
              <div className="rounded-2xl bg-white/10 border border-white/20 aspect-square flex flex-col items-center justify-center p-6 text-center">
                <ShieldCheck className="w-10 h-10 text-white mb-2" />
                <p className="text-sm font-semibold">Komitmen CV. Arthamas Graha</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-100 mb-2">
              Komitmen Kami
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Terus Membangun dengan Prinsip Syari’ah & Kepuasan Klien
            </h3>
            <p className="mt-4 text-sm sm:text-base text-blue-50 leading-relaxed">
              Sejak berdiri pada tahun 2018, kami menjaga komitmen awal untuk berkarya nyata dalam setiap proyek pemerintah maupun swasta. Dengan sistem kerjasama yang transparan, amanah, dan bebas riba, kami memastikan hasil pekerjaan memenuhi spesifikasi teknis serta harapan klien.
            </p>
            <div className="mt-6 pt-5 border-t border-white/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-blue-100">
              <span>Transparan & Bebas Riba</span>
              <span aria-hidden="true">·</span>
              <span>Berstandar Mutu Konstruksi</span>
              <span aria-hidden="true">·</span>
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                Instagram: {COMPANY_INFO.instagram}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Sarana Pendukung Kerja (terpisah sendiri dalam alur vertikal yang sama) */}
      <section
        id="sarana"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-16 md:pt-16 md:pb-20 border-t border-slate-200 scroll-mt-20"
      >
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Sarana Pendukung Kerja
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-500">
            Armada operasional dan peralatan konstruksi milik perusahaan untuk mendukung kelancaran pengerjaan di lapangan.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FLEET_ASSETS.map((asset) => (
            <article
              key={asset.code}
              className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
            >
              {!failedImages[`fleet-${asset.code}`] ? (
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={asset.image}
                    alt={asset.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(`fleet-${asset.code}`)}
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-blue-50 flex items-center justify-center">
                  <Truck className="w-8 h-8 text-[#3A75C4]" />
                </div>
              )}
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  {asset.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {asset.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

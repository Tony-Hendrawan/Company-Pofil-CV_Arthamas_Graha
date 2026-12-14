import React, { useState } from 'react';
import { Hammer, Compass, PaintRoller, FileCheck2, Building2 } from 'lucide-react';
import { ABOUT_CONTENT, SERVICES, ServiceItem } from '../data/companyProfile';

const SERVICE_ICONS: Record<ServiceItem['iconKey'], React.ReactNode> = {
  build: <Hammer className="w-8 h-8 stroke-[1.75] text-white" />,
  design: <Compass className="w-8 h-8 stroke-[1.75] text-white" />,
  renovation: <PaintRoller className="w-8 h-8 stroke-[1.75] text-white" />,
  permit: <FileCheck2 className="w-8 h-8 stroke-[1.75] text-white" />,
};

export const AboutAndServices: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* Section 2A: About / Dedication Split matching Image 2 top */}
      <section id="tentang" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-20 scroll-mt-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] text-slate-900">
              {ABOUT_CONTENT.headline}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] md:text-base text-slate-600 leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
              <span>Perseroan Komanditer (CV)</span>
              <span aria-hidden="true">·</span>
              <span>Berbasis Prinsip Syari’ah</span>
              <span aria-hidden="true">·</span>
              <span>Purwokerto Selatan, Kab. Banyumas</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            {!imgError ? (
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 aspect-[16/10]">
                <img
                  src={ABOUT_CONTENT.officeImage}
                  alt={ABOUT_CONTENT.officeImageAlt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-blue-50 aspect-[16/10] flex flex-col items-center justify-center p-6 text-center">
                <Building2 className="w-9 h-9 text-[#3A75C4] mb-2" />
                <p className="text-sm font-semibold text-slate-800">Tim Manajemen CV. Arthamas Graha</p>
              </div>
            )}
            <p className="mt-3 text-xs text-slate-500">
              Kantor Layanan CV. Arthamas Graha — Konsultasi & perencanaan proyek bersama klien
            </p>
          </div>
        </div>
      </section>

      {/* Section 2B: Rounded Cobalt Blue Feature Band matching Image 2 bottom */}
      <section id="layanan" className="px-2 sm:px-4 md:px-6 pb-8 scroll-mt-24">
        <div className="max-w-[1360px] mx-auto bg-[#3A75C4] text-white rounded-[24px] md:rounded-[32px] px-6 py-12 sm:px-10 md:px-14 md:py-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl tracking-tight mb-12">
            <span className="font-normal text-blue-100">Membangun dengan </span>
            <span className="font-extrabold text-white">Amanah & Profesional</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {SERVICES.map((service) => (
              <div key={service.id} className="flex flex-col">
                <div className="mb-4">{SERVICE_ICONS[service.iconKey]}</div>
                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-blue-100/90 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

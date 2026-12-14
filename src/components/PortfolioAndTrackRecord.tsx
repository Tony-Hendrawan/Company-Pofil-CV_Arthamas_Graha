import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, X } from 'lucide-react';
import {
  PORTFOLIO_WORKS,
  CONSTRUCTION_PROJECTS,
  PBG_PROJECTS,
  COMPANY_INFO,
  PortfolioWork,
} from '../data/companyProfile';

type ProofTab = 'proyek' | 'pbg';

export const PortfolioAndTrackRecord: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null);
  const [activeTab, setActiveTab] = useState<ProofTab>('proyek');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSlides = Math.ceil(PORTFOLIO_WORKS.length / 2);
  const visibleWorks = PORTFOLIO_WORKS.slice(slideIndex * 2, slideIndex * 2 + 2);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section id="portofolio" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-20 scroll-mt-20">
      {/* Header Row matching Image 3 */}
      <div className="flex items-center justify-between gap-4 mb-10">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Portofolio Pilihan
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Dokumentasi pekerjaan konstruksi, pengembangan perumahan, dan desain arsitektur CV. Arthamas Graha
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Portofolio sebelumnya"
            className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 hover:border-[#3A75C4] hover:text-[#3A75C4] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Portofolio berikutnya"
            className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 hover:border-[#3A75C4] hover:text-[#3A75C4] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2-Column Showcase Cards matching Image 3 */}
      <div className="grid md:grid-cols-2 gap-8">
        {visibleWorks.map((work) => (
          <article key={work.id} className="group">
            <button
              type="button"
              onClick={() => setSelectedWork(work)}
              className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A75C4] rounded-2xl"
            >
              {!failedImages[work.id] ? (
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                  <img
                    src={work.image}
                    alt={work.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(work.id)}
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-blue-50 aspect-[16/10] flex flex-col items-center justify-center p-6 text-center">
                  <Building2 className="w-9 h-9 text-[#3A75C4] mb-2" />
                  <p className="text-sm font-semibold text-slate-800">{work.title}</p>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#3A75C4] transition-colors">
                  {work.title}
                </h3>
                <span className="text-sm text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                  {work.specLabel}
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* PDF Track Record: Proyek Konstruksi & Jasa PBG */}
      <div id="rekam-jejak" className="mt-16 pt-12 border-t border-slate-200 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Rekam Jejak Pekerjaan
            </h3>
            <p className="mt-1.5 text-sm text-slate-500">
              Daftar pengalaman proyek konstruksi dan jasa perizinan PBG yang telah diselesaikan.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Rekam jejak perusahaan"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-xl"
          >
            {[
              { id: 'proyek' as const, label: 'Pengalaman Proyek' },
              { id: 'pbg' as const, label: 'Jasa Perizinan PBG' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3A75C4] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-5 sm:p-7">
          {activeTab === 'proyek' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 pr-4">No</th>
                    <th className="py-3 pr-4">Nama Kegiatan</th>
                    <th className="py-3 pr-4">Bidang</th>
                    <th className="py-3 pr-4">Lokasi Pekerjaan</th>
                    <th className="py-3 pr-4">Periode</th>
                    <th className="py-3 text-right">Nilai Proyek</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-sm text-slate-700">
                  {CONSTRUCTION_PROJECTS.map((item) => (
                    <tr key={item.no} className="hover:bg-white/80 transition-colors">
                      <td className="py-3.5 pr-4 font-semibold text-slate-500 tabular-nums">
                        {item.no}.
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-slate-900">
                        {item.activity}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-600 whitespace-nowrap">
                        {item.field}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-600">{item.location}</td>
                      <td className="py-3.5 pr-4 text-slate-600 tabular-nums">{item.period}</td>
                      <td className="py-3.5 text-right font-bold text-[#3A75C4] tabular-nums whitespace-nowrap">
                        {item.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'pbg' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 pr-4">No</th>
                    <th className="py-3 pr-4">Bidang</th>
                    <th className="py-3 pr-4">Nama Kegiatan</th>
                    <th className="py-3 pr-4">Lokasi Pekerjaan</th>
                    <th className="py-3 pr-4">Tahun</th>
                    <th className="py-3 text-right">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-sm text-slate-700">
                  {PBG_PROJECTS.map((item) => (
                    <tr key={item.no} className="hover:bg-white/80 transition-colors">
                      <td className="py-3.5 pr-4 font-semibold text-slate-500 tabular-nums">
                        {item.no}.
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-slate-900 whitespace-nowrap">
                        {item.field}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-800">{item.activity}</td>
                      <td className="py-3.5 pr-4 text-slate-600">{item.location}</td>
                      <td className="py-3.5 pr-4 text-slate-600 tabular-nums">{item.period}</td>
                      <td className="py-3.5 text-right font-semibold text-[#3A75C4] tabular-nums whitespace-nowrap">
                        {item.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Portfolio Detail Modal */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-work-title"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              <img
                src={selectedWork.image}
                alt={selectedWork.alt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Tutup detail proyek"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-slate-800 hover:text-[#3A75C4] flex items-center justify-center shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="text-xs font-semibold text-[#3A75C4]">
                {selectedWork.category} · {selectedWork.location}
              </div>
              <h3 id="modal-work-title" className="mt-1 text-2xl font-extrabold text-slate-900">
                {selectedWork.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {selectedWork.description}
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {selectedWork.specLabel}
                </span>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setSelectedWork(null)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3A75C4] hover:bg-[#2E61A8] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  Konsultasi via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

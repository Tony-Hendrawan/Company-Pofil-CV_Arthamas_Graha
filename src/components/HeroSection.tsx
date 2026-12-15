import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyProfile';

export function HeroSection() {
  return (
    <section id="beranda" aria-labelledby="hero-title" className="mx-auto w-[97.4%] max-w-[116rem] py-3 sm:py-5">
      <div className="grid overflow-hidden rounded-[clamp(1rem,1.6vw,2rem)] bg-[#b2eae6] text-[#203638] min-[781px]:min-h-[clamp(28rem,35vw,42rem)] min-[781px]:grid-cols-2">
        <div className="self-center p-[clamp(1.35rem,5.5vw,7rem)]">
          <h1 id="hero-title" className="max-w-[15ch] font-[Georgia,serif] text-[clamp(2.4rem,3.65vw,4.25rem)] font-normal leading-[1.06] tracking-[-.035em]">
            Bangun dan renovasi rumah Anda
          </h1>
          <p className="my-6 max-w-[42ch] text-[clamp(1rem,1.25vw,1.35rem)] leading-relaxed">
            Sejak 2018, CV Arthamas Graha melayani pembangunan rumah, renovasi, desain arsitektur, dan perizinan PBG/SLF dengan prinsip syariah di Jawa Tengah.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-[#203638] px-5 text-white hover:bg-[#304f50]">
              Konsultasi proyek
            </a>
            <a href="#portofolio" className="inline-flex min-h-12 items-center gap-2 underline underline-offset-4">
              Lihat portofolio <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 text-sm">Lebih dari 50 unit dalam proyek dan perizinan PBG.</p>
        </div>
        <figure className="relative min-w-0">
          <img src="/assets/pdf/img_97_1280x720.jpg" alt="Tampak luar desain kos dua lantai G Residence." width="1280" height="720" fetchPriority="high" className="aspect-[2/1] w-full object-cover min-[781px]:absolute min-[781px]:inset-0 min-[781px]:h-full" />
          <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%_-_1.5rem)] rounded-sm bg-white px-3 py-2 text-xs text-[#203638]">
            G Residence · Desain kos dua lantai
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

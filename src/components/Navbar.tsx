import { useLayoutEffect, useRef } from 'react';
import { COMPANY_INFO } from '../data/companyProfile';

const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Visi & Misi', href: '#visi-misi' },
  { label: 'Sarana', href: '#sarana' },
];

export function Navbar() {
  const navigation = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const nav = navigation.current!;
    const mobile = matchMedia('(width < 768px)');
    function syncNavigation() {
      if (mobile.matches) nav.setAttribute('popover', 'auto');
      else nav.removeAttribute('popover');
    }
    syncNavigation();
    mobile.addEventListener('change', syncNavigation);
    return () => mobile.removeEventListener('change', syncNavigation);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white text-slate-900">
      <div className="mx-auto flex min-h-15 max-w-[1360px] items-center justify-between gap-3 px-3 lg:min-h-20 lg:justify-between lg:gap-8 lg:px-8">
        <a href="#beranda" aria-label={COMPANY_INFO.name + ', beranda'} className="flex shrink-0 items-center gap-2.5 ">
          <img src={COMPANY_INFO.logo} alt="" width="32" height="40" className="h-10 w-8 object-contain" />
          <span className="text-base font-bold tracking-tight lg:text-lg">{COMPANY_INFO.name}</span>
        </a>
        <button type="button" className="nav-trigger" popoverTarget="main-navigation">Menu <span aria-hidden="true" /></button>
        <nav id="main-navigation" ref={navigation} onClick={(event) => {
          if ((event.target as HTMLElement).closest('a') && event.currentTarget.matches(':popover-open')) event.currentTarget.hidePopover();
        }} aria-label="Navigasi utama" className="site-nav flex min-w-0 items-center gap-4 overflow-x-auto overscroll-x-contain whitespace-nowrap py-1 pr-3 pl-1 text-sm font-medium [scrollbar-width:thin] lg:gap-7">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="inline-flex min-h-11 shrink-0 items-center hover:text-[#3A75C4] hover:underline underline-offset-4 transition-colors">
              {item.label}
            </a>
          ))}
          <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#EEF4FC] px-4 font-semibold text-[#3A75C4] hover:bg-[#E1ECFA] transition-colors">
            Hubungi Kami
          </a>
        </nav>
      </div>
    </header>
  );
}

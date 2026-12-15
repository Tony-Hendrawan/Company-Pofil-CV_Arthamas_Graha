/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLayoutEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndServices } from './components/AboutAndServices';
import { PortfolioAndTrackRecord } from './components/PortfolioAndTrackRecord';
import { VisionAndFleetSections } from './components/VisionAndFleetSections';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll(
      '#beranda > div, #tentang > div > div, #layanan > div, #portofolio > div:first-child, #portofolio > .grid, #rekam-jejak > div, #visi-misi > div, #sarana > div:first-child, #sarana article, footer > div'
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const state = entry.isIntersecting ? 'visible' : 'outside';
        entry.target.setAttribute('data-reveal', state);
      }
    }, { rootMargin: '-32px 0px -24px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutAndServices />
        <PortfolioAndTrackRecord />
        <VisionAndFleetSections />
      </main>
      <ContactAndFooter />
    </div>
  );
}

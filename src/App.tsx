/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndServices } from './components/AboutAndServices';
import { PortfolioAndTrackRecord } from './components/PortfolioAndTrackRecord';
import { VisionAndFleetSections } from './components/VisionAndFleetSections';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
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

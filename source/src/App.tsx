/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DetailModal } from './components/DetailModal';
import { EarthBackdrop } from './components/EarthBackdrop';
import { HeaderNav } from './components/HeaderNav';
import { PortfolioSections } from './components/PortfolioSections';
import {
  INQUIRY_TOPICS,
  PORTFOLIO_PROFILE,
} from './data/portfolioData';

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);

  return (
    <div className="relative min-h-screen bg-[#02040A] text-[#F1F5F9]">
      {/* Persistent photorealistic Half-Earth backdrop (dedicated 16:9 desktop / 9:16 mobile) */}
      <EarthBackdrop />

      <HeaderNav />

      {/* Clean, serene Hero: starry dark space above, realistic Half-Earth below — zero CTA clutter */}
      <section
        id="hero"
        aria-label="Hero"
        className="relative z-10 flex min-h-[100svh] flex-col justify-between px-5 pt-24 pb-8 sm:px-8 sm:pt-28"
      >
        <div className="mx-auto w-full max-w-[1100px] flex flex-col items-center text-center pt-8 sm:pt-12 md:pt-16">
          <p className="font-mono text-xs tracking-wide text-[#CBD5E1]">
            <span>{PORTFOLIO_PROFILE.name}</span>
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-tight text-white max-w-3xl">
            <span className="text-[#E11D48]">Cloud Security</span> &amp; M365 Consultant
          </h1>
          <p className="mt-4 max-w-[54ch] text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
            {PORTFOLIO_PROFILE.heroSubtitle}
          </p>
        </div>

        {/* Quiet scroll & rotate cue anchored cleanly at the very bottom */}
        <div className="mx-auto mt-auto flex flex-col items-center gap-2">
          <p className="font-mono text-[11px] text-[#E2E8F0]/70">
            Drag globe to rotate
          </p>
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1 text-[11px] font-mono text-[#E2E8F0]/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <PortfolioSections
        onSelectProject={setActiveProjectId}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />

      <footer className="relative z-10 border-t border-white/10 bg-[#02040A]/88 py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 text-xs text-[#94A3B8]">
          <p>
            <span className="font-display font-bold text-[#E11D48]">
              {PORTFOLIO_PROFILE.brandPrefix}
            </span>
            <span className="font-display font-bold text-[#F1F5F9]">
              {PORTFOLIO_PROFILE.brandSuffix}
            </span>
            <span className="mx-2 text-white/20">·</span>
            <span>{PORTFOLIO_PROFILE.name}</span>
          </p>
          <p className="font-mono">
            © {new Date().getFullYear()} · Built for GitHub Pages
          </p>
        </div>
      </footer>

      <DetailModal
        activeProjectId={activeProjectId}
        onClose={() => setActiveProjectId(null)}
        onNavigate={setActiveProjectId}
      />
    </div>
  );
}

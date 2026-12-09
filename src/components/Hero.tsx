import { ArrowDown, Braces, FileText } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { NeuralOrb } from './PortfolioArtwork';

interface HeroProps {
  onProjects: () => void;
  onResume: () => void;
}

export function Hero({ onProjects, onResume }: HeroProps) {
  return (
    <section className="relative grid items-center gap-4 pt-12 pb-7 sm:pt-16 lg:min-h-[525px] lg:grid-cols-[1.05fr_.95fr] lg:gap-3 lg:py-12">
      <div className="relative z-10">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-[#201834] px-3 py-1.5 font-mono text-[12px] font-semibold tracking-[.13em] text-violet-200">
          <Braces size={15} aria-hidden="true" /> {profileData.badge}
        </p>
        <h1 className="text-[clamp(3.5rem,8vw,7.45rem)] leading-[.95] font-bold tracking-[-.075em] text-white">
          {profileData.firstName}
          <br />
          <span className="bg-gradient-to-r from-[#9ab9ff] via-[#b99bff] to-[#eea6ed] bg-clip-text pr-2 text-transparent">
            {profileData.lastName}
          </span>
        </h1>
        <p className="mt-6 max-w-[490px] text-[17px] leading-[1.7] text-slate-300 sm:text-[18px]">
          {profileData.heroSummary}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onProjects}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#bca4ff] px-4 text-[14px] font-bold text-[#150d29] transition-colors hover:bg-[#d2c0ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
          >
            Explore projects <ArrowDown size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onResume}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-lg border border-[#47415d] bg-[#141424] px-4 text-[14px] font-semibold text-slate-100 transition-colors hover:bg-[#23203a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
          >
            <FileText size={16} aria-hidden="true" /> View résumé
          </button>
        </div>
      </div>
      <NeuralOrb />
    </section>
  );
}

import { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Compass, Layers } from 'lucide-react';
import { achievementHighlights, profile } from '../data/portfolioData';
import { Reveal } from './Reveal';

const pillarIcons = [Compass, Layers, CheckCircle2];

export function AboutSection() {
  const [selectedAchievementId, setSelectedAchievementId] = useState<string>(
    achievementHighlights[0]?.id ?? '',
  );

  return (
    <section id="sobre" className="bg-[#F6F8FB] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Section title & core pillars */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                01. Sobre mim
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#111214]"
                style={{ textWrap: 'balance' }}
              >
                {profile.aboutTitle}
              </h2>
            </Reveal>

            <div className="mt-10 divide-y divide-[#DCE3EE] border-y border-[#DCE3EE]">
              {profile.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index % pillarIcons.length];
                return (
                  <Reveal key={pillar.title} delay={0.05 * (index + 1)}>
                    <div className="group flex items-start gap-4 py-5 transition-colors">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EE] bg-white text-[#1D4ED8] transition-colors duration-200 group-hover:border-[#C8D7F2] group-hover:bg-[#ECF2FC]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#111214]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#4A4D52]">
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right column: Authentic bio + interactive Antarte achievements spotlight */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="space-y-5 text-base leading-[1.75] text-[#27292E] sm:text-[17px]">
                {profile.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Claim-to-proof adjacency: Interactive Principais Conquistas */}
            <Reveal delay={0.14}>
              <div className="mt-12">
                <div className="flex items-center justify-between border-b border-[#DCE3EE] pb-3">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold text-[#111214]">
                      Principais Conquistas em Destaque
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#64748B]">Antarte</span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {achievementHighlights.map((item) => {
                    const isSelected = selectedAchievementId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedAchievementId(item.id)}
                        aria-pressed={isSelected}
                        className={`group rounded-xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                          isSelected
                            ? 'border-[#99D5C9] bg-[#EDF6F3]'
                            : 'border-[#DCE3EE] bg-white hover:border-[#B6C7E6] hover:bg-[#F8FAFE]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs text-[#64748B]">
                          <span
                            className={`font-mono font-medium tabular-nums ${
                              isSelected ? 'text-[#0F766E]' : 'text-[#1D4ED8]'
                            }`}
                          >
                            {item.index}
                          </span>
                          <span>{item.company}</span>
                        </div>
                        <h4 className="mt-3 font-display text-base font-semibold leading-snug text-[#111214]">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A4D52]">
                          {item.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex justify-end">
                  <a
                    href="#experiencia"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] transition-colors hover:text-[#0F766E]"
                  >
                    <span>Explorar responsabilidades completas na Antarte</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

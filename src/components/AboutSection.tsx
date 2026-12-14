import { Award, CheckCircle2, Compass, Layers } from 'lucide-react';
import { achievementHighlights, profile } from '../data/portfolioData';
import { Reveal } from './Reveal';

const pillarIcons = [Compass, Layers, CheckCircle2];

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Section title & core pillars */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                01. Sobre mim
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#111214]"
                style={{ textWrap: 'balance' }}
              >
                {profile.aboutTitle}
              </h2>
            </Reveal>

            <div className="mt-10 divide-y divide-[#E2E2DE] border-y border-[#E2E2DE]">
              {profile.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index % pillarIcons.length];
                return (
                  <Reveal key={pillar.title} delay={0.05 * (index + 1)}>
                    <div className="flex items-start gap-4 py-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E2DE] bg-white text-[#1D4ED8]">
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

          {/* Right column: Authentic bio + Antarte achievements spotlight */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="space-y-5 text-base leading-[1.75] text-[#27292E] sm:text-[17px]">
                {profile.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Claim-to-proof adjacency: Principais Conquistas */}
            <Reveal delay={0.14}>
              <div className="mt-12">
                <div className="flex items-center justify-between border-b border-[#E2E2DE] pb-3">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold text-[#111214]">
                      Principais Conquistas em Destaque
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#71757C]">Antarte</span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {achievementHighlights.map((item) => (
                    <article
                      key={item.id}
                      className="group rounded-xl border border-[#E2E2DE] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5C5BE]"
                    >
                      <div className="flex items-center justify-between text-xs text-[#71757C]">
                        <span className="font-mono font-medium text-[#1D4ED8] tabular-nums">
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
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

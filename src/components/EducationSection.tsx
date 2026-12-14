import { useState } from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { educationContent, educationList } from '../data/portfolioData';
import { Reveal } from './Reveal';

type EducationFilter =
  | 'todas'
  | 'Formação Académica e Técnica'
  | 'Formação Complementar';

const educationFilters: { id: EducationFilter; label: string }[] = [
  { id: 'todas', label: 'Toda a Formação' },
  { id: 'Formação Académica e Técnica', label: 'Académica e Técnica' },
  { id: 'Formação Complementar', label: 'Complementar' },
];

export function EducationSection() {
  const [filter, setFilter] = useState<EducationFilter>('todas');

  const filteredItems =
    filter === 'todas'
      ? educationList
      : educationList.filter((item) => item.kind === filter);

  return (
    <section id="formacao" className="border-t border-[#DCE3EE] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                04. Formação
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#111214]"
                style={{ textWrap: 'balance' }}
              >
                {educationContent.sectionTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4D52]">
                {educationContent.sectionDescription}
              </p>

              {/* Interactive Education filter */}
              <div
                role="group"
                aria-label="Filtrar formação"
                className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-[#DCE3EE] bg-[#F6F8FB] p-1"
              >
                {educationFilters.map((opt) => {
                  const isActive = filter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFilter(opt.id)}
                      aria-pressed={isActive}
                      className={`min-h-10 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#12161F] text-white'
                          : 'text-[#4A4D52] hover:bg-white hover:text-[#111214]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#DCE3EE] border-y border-[#DCE3EE]">
              {filteredItems.map((item, idx) => {
                const isComplementary = item.kind === 'Formação Complementar';
                return (
                  <Reveal key={item.id} delay={0.05 * idx}>
                    <article className="group grid grid-cols-1 gap-3 rounded-lg px-3 py-6 transition-colors hover:bg-[#F6F8FB] sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <div className="sm:col-span-3">
                        <span className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums">
                          {item.period}
                        </span>
                      </div>

                      <div className="sm:col-span-9">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                          {isComplementary ? (
                            <BookOpen className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                          ) : (
                            <GraduationCap
                              className="h-3.5 w-3.5 text-[#1D4ED8]"
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.kind}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.institution}</span>
                        </div>

                        <h3 className="mt-1.5 font-display text-lg font-bold text-[#111214] transition-colors group-hover:text-[#1D4ED8]">
                          {item.title}
                        </h3>

                        {item.highlight && (
                          <p className="mt-1.5 font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                            {item.highlight}
                          </p>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

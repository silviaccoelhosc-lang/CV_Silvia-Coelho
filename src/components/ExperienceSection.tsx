import { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import {
  experienceContent,
  experiences,
  type ExperienceCategory,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

const filterOptions: { id: ExperienceCategory; label: string }[] = [
  { id: 'todas', label: 'Todas as Áreas' },
  { id: 'compras', label: 'Compras & Procurement' },
  { id: 'logistica', label: 'Logística' },
  { id: 'administracao', label: 'Gestão Administrativa' },
];

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<ExperienceCategory>('todas');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    antarte: true,
    interdesign: true,
  });

  const filteredExperiences =
    activeFilter === 'todas'
      ? experiences
      : experiences.filter((item) => item.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experiencia"
      className="border-t border-[#E2E2DE] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                02. Experiência Profissional
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#111214]"
                style={{ textWrap: 'balance' }}
              >
                {experienceContent.sectionTitle}
              </h2>
            </div>

            {/* Interactive filter controls */}
            <div
              role="group"
              aria-label="Filtrar experiência por área"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E2DE] bg-[#F7F7F5] p-1"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    aria-pressed={isActive}
                    className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                      isActive
                        ? 'bg-[#111214] text-white shadow-xs'
                        : 'text-[#4A4D52] hover:bg-white/70 hover:text-[#111214]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          {filteredExperiences.map((item, idx) => {
            const isExpanded = Boolean(expandedIds[item.id]);

            return (
              <Reveal key={item.id} delay={0.04 * idx}>
                <article
                  className={`rounded-2xl border transition-colors duration-200 ${
                    item.featured
                      ? 'border-[#D4D4CE] bg-[#F7F7F5]'
                      : 'border-[#E2E2DE] bg-white hover:border-[#C5C5BE]'
                  }`}
                >
                  <div className="p-6 sm:p-8">
                    {/* Header metadata row (zero pills, clean typographic separators) */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#71757C]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8]">
                            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{item.company}</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.sector}</span>
                          {item.department && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{item.department}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111214] sm:text-2xl">
                          {item.role}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-start">
                        <p className="font-mono text-xs font-medium text-[#4A4D52] tabular-nums whitespace-nowrap">
                          {item.period}
                        </p>

                        <button
                          type="button"
                          onClick={() => toggleExpand(item.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E2E2DE] bg-white px-3 py-1.5 text-xs font-semibold text-[#111214] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#111214]"
                        >
                          <span>{isExpanded ? 'Recolher detalhes' : 'Ver funções'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#4A4D52] sm:text-[15px]">
                      {item.summary}
                    </p>

                    {isExpanded && (
                      <div className="mt-6 border-t border-[#E2E2DE] pt-6">
                        {item.achievements && item.achievements.length > 0 ? (
                          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                              <h4 className="font-display text-sm font-semibold text-[#111214]">
                                Responsabilidades Principais
                              </h4>
                              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4A4D52]">
                                {item.responsibilities.map((resp, rIdx) => (
                                  <li key={rIdx} className="flex items-start gap-3">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111214]"
                                    />
                                    <span>{resp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="lg:col-span-5 lg:border-l lg:border-[#E2E2DE] lg:pl-8">
                              <h4 className="font-display text-sm font-semibold text-[#1D4ED8]">
                                Principais Conquistas
                              </h4>
                              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#27292E]">
                                {item.achievements.map((ach, aIdx) => (
                                  <li key={aIdx} className="flex items-start gap-3">
                                    <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums pt-0.5">
                                      0{aIdx + 1}
                                    </span>
                                    <span>{ach}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <h4 className="font-display text-sm font-semibold text-[#111214]">
                              Funções Desempenhadas
                            </h4>
                            <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm leading-relaxed text-[#4A4D52] md:grid-cols-2 md:gap-x-8">
                              {item.responsibilities.map((resp, rIdx) => (
                                <li key={rIdx} className="flex items-start gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                                  />
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

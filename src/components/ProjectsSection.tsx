import { ArrowUpRight } from 'lucide-react';
import { projectsContent } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ProjectsSection() {
  if (!projectsContent.items || projectsContent.items.length === 0) {
    return null;
  }

  return (
    <section id="projetos" className="border-t border-[#DCE3EE] bg-[#F6F8FB] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
            Projetos
          </p>
          <h2
            className="mt-3 max-w-2xl font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#111214]"
            style={{ textWrap: 'balance' }}
          >
            {projectsContent.sectionTitle}
          </h2>
          {projectsContent.sectionDescription && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4A4D52] sm:text-base">
              {projectsContent.sectionDescription}
            </p>
          )}
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectsContent.items.map((project, idx) => (
            <Reveal key={project.id} delay={0.05 * idx}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-white transition-colors duration-200 hover:border-[#B6C7E6]">
                {project.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DCE3EE] bg-[#E8EEF6]">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    {(project.company || project.period) && (
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#71757C]">
                        {project.company && (
                          <span className="font-semibold text-[#1D4ED8]">
                            {project.company}
                          </span>
                        )}
                        {project.company && project.period && (
                          <span aria-hidden="true">·</span>
                        )}
                        {project.period && (
                          <span className="font-mono tabular-nums">{project.period}</span>
                        )}
                      </div>
                    )}

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111214]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A4D52] sm:text-[15px]">
                      {project.description}
                    </p>
                  </div>

                  {project.link && (
                    <div className="mt-6 pt-2">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#111214]"
                      >
                        <span>Ver projeto</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

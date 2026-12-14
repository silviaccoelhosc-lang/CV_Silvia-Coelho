import { useState } from 'react';
import { Cpu, FileSpreadsheet, Globe2, Sparkles } from 'lucide-react';
import {
  languages,
  skillsContent,
  softSkills,
  technicalSkills,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

export function SkillsSection() {
  const [selectedErp, setSelectedErp] = useState<string>(
    technicalSkills.erp[0]?.name ?? '',
  );
  const [selectedSoftSkill, setSelectedSoftSkill] = useState<string>(
    softSkills[0]?.name ?? '',
  );

  return (
    <section
      id="competencias"
      className="border-t border-[#DCE3EE] bg-[#F6F8FB] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
            03. Competências
          </p>
          <h2
            className="mt-3 max-w-2xl font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#111214]"
            style={{ textWrap: 'balance' }}
          >
            {skillsContent.sectionTitle}
          </h2>
        </Reveal>

        {/* Row 1: Technical Skills (Interactive ERP + Microsoft Office) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* ERP Systems */}
          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="h-full rounded-2xl border border-[#DCE3EE] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#DCE3EE] pb-4">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#111214]">
                    Competências Técnicas — ERP
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#64748B] tabular-nums">
                  {technicalSkills.erp.length} Sistemas
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                {technicalSkills.erp.map((erp) => {
                  const isActive = selectedErp === erp.name;
                  return (
                    <button
                      key={erp.name}
                      type="button"
                      onClick={() => setSelectedErp(erp.name)}
                      aria-pressed={isActive}
                      className={`grid w-full grid-cols-1 gap-2 rounded-xl border p-4 text-left transition-all duration-150 sm:grid-cols-12 sm:items-baseline sm:gap-6 ${
                        isActive
                          ? 'border-[#C8D7F2] bg-[#ECF2FC]'
                          : 'border-transparent bg-[#F8FAFC] hover:border-[#DCE3EE] hover:bg-white'
                      }`}
                    >
                      <p
                        className={`font-display text-base font-bold sm:col-span-4 ${
                          isActive ? 'text-[#1D4ED8]' : 'text-[#111214]'
                        }`}
                      >
                        {erp.name}
                      </p>
                      <p className="text-sm leading-relaxed text-[#4A4D52] sm:col-span-8">
                        {erp.context}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Microsoft Office on soft obsidian-slate surface */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="h-full rounded-2xl bg-[#12161F] p-6 text-white sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <FileSpreadsheet className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold tracking-wide">
                    Microsoft Office
                  </h3>
                </div>
                <span className="font-mono text-xs text-white/60">Produtividade</span>
              </div>

              <div className="mt-6 divide-y divide-white/10">
                {technicalSkills.office.map((tool) => (
                  <div key={tool.name} className="py-4 first:pt-0 last:pb-0">
                    <p className="font-display text-base font-semibold tracking-wide text-white">
                      {tool.name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">
                      {tool.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Interactive Soft Skills + Languages */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Personal Skills */}
          <Reveal className="lg:col-span-8" delay={0.12}>
            <div className="h-full rounded-2xl border border-[#DCE3EE] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#DCE3EE] pb-4">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#111214]">
                    Competências Pessoais
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#64748B]">Perfil Comportamental</span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {softSkills.map((skill) => {
                  const isActive = selectedSoftSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSoftSkill(skill.name)}
                      aria-pressed={isActive}
                      className={`rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-[#99D5C9] bg-[#EDF6F3]'
                          : 'border-[#DCE3EE] bg-[#F8FAFC] hover:border-[#B6C7E6] hover:bg-white'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isActive ? 'text-[#0F766E]' : 'text-[#1D4ED8]'
                        }`}
                      >
                        {skill.index}
                      </span>
                      <h4 className="mt-2 font-display text-sm font-bold text-[#111214]">
                        {skill.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4A4D52]">
                        {skill.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Languages */}
          <Reveal className="lg:col-span-4" delay={0.16}>
            <div className="h-full rounded-2xl border border-[#DCE3EE] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#DCE3EE] pb-4">
                <div className="flex items-center gap-2.5">
                  <Globe2 className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#111214]">
                    Idiomas
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#64748B] tabular-nums">
                  {languages.length} Línguas
                </span>
              </div>

              <div className="mt-6 divide-y divide-[#DCE3EE]">
                {languages.map((lang) => (
                  <div key={lang.name} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#111214]">
                        {lang.name}
                      </h4>
                      <span className="font-mono text-xs font-medium text-[#0F766E]">
                        {lang.level}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A4D52]">
                      {lang.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

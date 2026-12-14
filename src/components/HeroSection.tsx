import { useState } from 'react';
import { ArrowDownRight, Download, Eye, MapPin } from 'lucide-react';
import { downloadCvPdf, profile } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCvPreview: () => void;
}

export function HeroSection({ onOpenCvPreview }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="inicio"
      className="border-b border-[#DCE3EE] bg-gradient-to-br from-[#F6F8FB] via-[#EFF4FC] to-[#EEF6F4]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-12 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column: Typographic hierarchy & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#4A4D52]">
                <span className="inline-flex items-center gap-1.5 text-[#111214]">
                  <MapPin className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
                <span aria-hidden="true" className="text-[#9CA3AF]">
                  ·
                </span>
                <span className="text-[#4A4D52]">{profile.heroKickerArea}</span>
              </div>

              <h1
                className="mt-5 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-tight text-[#111214]"
                style={{ textWrap: 'balance' }}
              >
                {profile.name}
              </h1>

              <p
                className="mt-3 font-display text-[clamp(1.25rem,2.1vw,1.65rem)] font-medium leading-snug text-[#1D4ED8]"
                style={{ textWrap: 'balance' }}
              >
                {profile.heroSubtitle}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#3F444E] sm:text-[17px]">
                {profile.heroSummary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#experiencia"
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#12161F] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
              >
                <span>Explorar Percurso</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {profile.cvDownloadUrl && (
                <>
                  <button
                    type="button"
                    onClick={onOpenCvPreview}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#C8D7F2] bg-[#ECF2FC] px-4 py-3 text-sm font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1D4ED8] hover:bg-[#E1EBFB]"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Visualizar CV</span>
                  </button>

                  <a
                    href={profile.cvDownloadUrl}
                    download="CV_Silvia_Coelho.pdf"
                    onClick={(e) => {
                      e.preventDefault();
                      void downloadCvPdf(profile.cvDownloadUrl);
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#DCE3EE] bg-white px-4 py-3 text-sm font-semibold text-[#111214] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#12161F] hover:bg-[#F6F8FB]"
                  >
                    <Download className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                    <span>Descarregar PDF</span>
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Right column: Authentic portrait */}
          <div className="lg:col-span-5">
            <div className="group relative h-[380px] overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#E8EEF6] sm:h-[440px] lg:h-full lg:min-h-[430px]">
              {!imageError && profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={profile.photoAlt || `Retrato profissional de ${profile.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#ECF2FC] to-[#EDF6F3] p-8 text-center">
                  <span className="font-display text-4xl font-bold text-[#111214]">SC</span>
                  <span className="mt-2 text-sm font-medium text-[#4A4D52]">
                    {profile.name}
                  </span>
                </div>
              )}

              {/* Measured scrim for legible overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0D131F]/85 via-[#0D131F]/45 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-mono text-xs tracking-wide text-white/85 tabular-nums">
                  {profile.currentRoleOverlayPeriod}
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-tight">
                  {profile.currentRoleOverlayTitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column key facts strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#DCE3EE] overflow-hidden rounded-2xl border border-[#DCE3EE] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {profile.keyFacts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`p-6 transition-colors duration-200 hover:bg-[#F4F8FE] ${
                idx < 2 ? 'sm:border-b sm:border-[#DCE3EE] lg:border-b-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-[#DCE3EE] lg:border-l-0' : ''}`}
            >
              <p className="font-display text-xl font-bold tracking-tight text-[#111214] tabular-nums">
                {fact.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1D4ED8]">{fact.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A4D52]">{fact.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle architectural marquee divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[#DCE3EE] bg-white py-3.5"
      >
        <div className="animate-marquee select-none">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {profile.marqueeItems.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-8 text-xs font-medium tracking-wide text-[#4A4D52] whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="text-[#CBD5E1]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

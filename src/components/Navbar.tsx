import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navLinks = [
  { href: '#sobre', id: 'sobre', label: 'Sobre mim' },
  { href: '#experiencia', id: 'experiencia', label: 'Experiência' },
  { href: '#competencias', id: 'competencias', label: 'Competências' },
  { href: '#formacao', id: 'formacao', label: 'Formação' },
  { href: '#contactos', id: 'contactos', label: 'Contactos' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionElements = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F6F8FB]/95 backdrop-blur-md border-b border-[#DCE3EE]'
          : 'bg-[#F6F8FB] border-b border-transparent'
      }`}
    >
      {/* Subtle 2px reading progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#1D4ED8] to-[#0F766E] transition-transform duration-150"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-display text-lg font-bold tracking-tight text-[#111214] whitespace-nowrap shrink-0"
        >
          {profile.name}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4D52]"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#1D4ED8] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#1D4ED8] after:w-full'
                    : 'hover:text-[#111214] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) & menu trigger (mobile) */}
        <div className="flex items-center shrink-0">
          <a
            href="#contactos"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#12161F] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
          >
            Contactar
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE3EE] bg-white text-[#111214] md:hidden transition-colors duration-150 hover:border-[#1D4ED8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="border-t border-[#DCE3EE] bg-white px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                  activeId === link.id
                    ? 'bg-[#ECF2FC] text-[#1D4ED8]'
                    : 'text-[#111214] hover:bg-[#F6F8FB]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contactos"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
            >
              Contactar
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

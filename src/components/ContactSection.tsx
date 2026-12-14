import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Eye, Mail, MapPin, Phone, Send } from 'lucide-react';
import { contacts, downloadCvPdf, profile } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenCvPreview: () => void;
}

export function ContactSection({ onOpenCvPreview }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [launchedNotice, setLaunchedNotice] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalSubject =
      subject.trim() || `Contacto Profissional — ${senderName.trim() || 'Oportunidade'}`;
    const bodyLines = [
      senderName.trim() ? `De: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter((line, idx) => idx > 0 || line !== '')
      .join('\n');

    const mailtoUrl = `mailto:${contacts.email}?subject=${encodeURIComponent(
      finalSubject,
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setLaunchedNotice(true);
    window.setTimeout(() => setLaunchedNotice(false), 4000);
  };

  return (
    <footer id="contactos" className="bg-[#12161F] text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-xs font-medium text-[#60A5FA] tabular-nums">
                05. Contactos
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                {contacts.heading}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                {contacts.description}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
                {/* Email */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-white/60">Email</p>
                      <a
                        href={`mailto:${contacts.email}`}
                        className="text-sm font-medium text-white transition-colors hover:text-[#60A5FA]"
                      >
                        {contacts.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contacts.email, 'email')}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/50 hover:bg-white/5"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-white/60">Telefone</p>
                      <a
                        href={`tel:+351${contacts.phoneRaw}`}
                        className="font-mono text-sm font-medium text-white tabular-nums transition-colors hover:text-[#60A5FA]"
                      >
                        {contacts.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contacts.phoneRaw, 'phone')}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/50 hover:bg-white/5"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar número</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 py-4">
                  <MapPin className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-white/60">Localização</p>
                    <p className="text-sm font-medium text-white">{contacts.location}</p>
                  </div>
                </div>
              </div>

              {profile.cvDownloadUrl && (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.cvDownloadUrl}
                    download="CV_Silvia_Coelho.pdf"
                    onClick={(e) => {
                      e.preventDefault();
                      void downloadCvPdf(profile.cvDownloadUrl);
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#111214] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#ECF2FC]"
                  >
                    <Download className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                    <span>Descarregar CV Completo (PDF)</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenCvPreview}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/50 hover:bg-white/10"
                  >
                    <Eye className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>Visualizar CV</span>
                  </button>
                </div>
              )}
            </Reveal>
          </div>

          {/* Right column: Mailto message composer */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-bold tracking-wide text-white">
                  {contacts.formTitle}
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  {contacts.formSubtitle}{' '}
                  <span className="text-white">{contacts.email}</span>.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-white/80"
                    >
                      O seu nome ou empresa
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Ex.: Ana Martins · Departamento de RH"
                      className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#181B20] px-4 py-2.5 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-white/80"
                    >
                      Assunto
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Ex.: Oportunidade para Responsável de Compras"
                      className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#181B20] px-4 py-2.5 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-white/80"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Escreva uma breve nota sobre o contacto ou oportunidade..."
                      className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#181B20] px-4 py-2.5 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Abrir cliente de email</span>
                  </button>

                  {launchedNotice && (
                    <span
                      role="status"
                      className="text-xs font-medium text-[#60A5FA]"
                    >
                      A abrir aplicação de email...
                    </span>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>

        {/* Quiet bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#sobre" className="transition-colors hover:text-white">
              Sobre mim
            </a>
            <a href="#experiencia" className="transition-colors hover:text-white">
              Experiência
            </a>
            <a href="#competencias" className="transition-colors hover:text-white">
              Competências
            </a>
            <a href="#formacao" className="transition-colors hover:text-white">
              Formação
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

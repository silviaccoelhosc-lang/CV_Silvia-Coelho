import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { downloadCvPdf, profile } from '../data/portfolioData';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ open, onClose }: CvPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !profile.cvDownloadUrl) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pré-visualização do CV de ${profile.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12161F]/70 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE3EE] bg-[#F6F8FB] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <h2 className="font-display text-sm font-bold text-[#111214] sm:text-base">
              CV · {profile.name} (PDF)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.cvDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#DCE3EE] bg-white px-3 py-1.5 text-xs font-semibold text-[#111214] whitespace-nowrap shrink-0 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Abrir em nova aba</span>
              <span className="sm:hidden">Abrir</span>
            </a>

            <button
              type="button"
              onClick={() => void downloadCvPdf(profile.cvDownloadUrl)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Descarregar</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar pré-visualização"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3EE] bg-white text-[#111214] transition-colors hover:border-[#111214]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-[#EAEFF6]">
          <iframe
            src={`${profile.cvDownloadUrl}#view=FitH`}
            title={`Currículo de ${profile.name}`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

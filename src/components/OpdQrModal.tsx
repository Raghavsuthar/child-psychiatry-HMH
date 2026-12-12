import { useEffect } from 'react';
import { Language } from '../types';
import { OpdQrCard } from './OpdQrCard';

interface OpdQrModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

const MODAL_LABELS: Record<
  Language,
  { title: string; subtitle: string; closeLabel: string }
> = {
  en: {
    title: 'OPD Desk QR Code',
    subtitle:
      'Scan with any phone camera to open the Child Psychiatry Family Guide.',
    closeLabel: 'Close QR code window',
  },
  hi: {
    title: 'ओपीडी डेस्क क्यूआर (QR) कोड',
    subtitle:
      'चाइल्ड साइकेट्री फैमिली गाइड खोलने के लिए किसी भी फोन कैमरे से स्कैन करें।',
    closeLabel: 'QR कोड विंडो बंद करें',
  },
  gu: {
    title: 'OPD ડેસ્ક QR કોડ',
    subtitle:
      'ચાઇલ્ડ સાયકિયાટ્રી ફેમિલી ગાઇડ ખોલવા માટે કોઈપણ ફોન કેમેરાથી સ્કેન કરો.',
    closeLabel: 'QR કોડ વિન્ડો બંધ કરો',
  },
};

export function OpdQrModal({ isOpen, language, onClose }: OpdQrModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const labels = MODAL_LABELS[language];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-navy/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opd-qr-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="opd-qr-modal-shell bg-surface rounded-card border border-outline shadow-tile-hover w-full max-w-2xl max-h-[92vh] overflow-y-auto flex flex-col">
        <div className="opd-qr-controls flex items-start justify-between gap-4 px-6 py-4 bg-surface-card border-b border-outline sticky top-0 z-10">
          <div className="flex flex-col gap-0.5">
            <h2
              id="opd-qr-modal-title"
              className="font-headline text-[20px] font-medium text-on-surface"
            >
              {labels.title}
            </h2>
            <p className="text-[13px] text-on-surface-muted">
              {labels.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline bg-surface text-on-surface hover:bg-surface-warm transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6">
          <OpdQrCard language={language} compact />
        </div>
      </div>
    </div>
  );
}

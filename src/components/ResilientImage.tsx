import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackTone?: 'teal' | 'amber' | 'navy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'family_restroom',
  fallbackTone = 'teal',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  const toneClasses: Record<string, string> = {
    teal: 'bg-surface-teal text-primary',
    amber: 'bg-surface-amber text-on-accent',
    navy: 'bg-surface-navy text-primary',
  };

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center ${toneClasses[fallbackTone]} ${className}`}
      >
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface-card text-primary shadow-sm">
          <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </span>
        <span className="text-body-md text-on-surface font-semibold max-w-sm">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

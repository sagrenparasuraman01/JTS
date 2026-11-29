import React, {useState} from 'react';
import {ShieldAlert} from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#10141E] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`brightness-[1.16] contrast-[1.05] saturate-[1.06] ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 industrial-surface p-6 text-center">
          <ShieldAlert className="h-8 w-8 text-[#DC2626]" aria-hidden="true" />
          <p className="font-display text-lg font-bold tracking-wide text-white uppercase">
            {fallbackLabel || 'Jaydons Towing Services'}
          </p>
        </div>
      )}
    </div>
  );
}

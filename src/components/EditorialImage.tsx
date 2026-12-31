import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#F8F7F4] ${containerClassName}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8F7F4] via-[#EFECE6] to-[#E7E1D6] p-8 text-center">
          <span className="font-display text-lg tracking-wide text-[#5E5E5E]">Atelier Verre</span>
          <span className="mt-1 text-xs text-[#777777]">{alt}</span>
        </div>
      )}
    </div>
  );
}

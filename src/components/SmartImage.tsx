import { useState } from 'react';
import { Activity } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SmartImage({ src, alt, className = '' }: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-slate-500 border border-slate-200 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Activity className="w-7 h-7 text-sky-700 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-600 px-4 text-center">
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

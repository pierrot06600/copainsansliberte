import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface SlideIllustrationProps {
  src?: string;
  alt?: string;
  captionTitle: string;
}

export const SlideIllustration: React.FC<SlideIllustrationProps> = ({
  src,
  alt,
  captionTitle
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className="flex h-full min-h-[260px] w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-amber-50 p-8 text-center"
        role="img"
        aria-label={alt || captionTitle}
      >
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm border border-slate-200">
          <Sparkles className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-semibold text-slate-800">{captionTitle}</p>
        <p className="mt-1 text-sm text-slate-600">Illustration de discussion en classe</p>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[260px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <img
        src={src}
        alt={alt || captionTitle}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
};

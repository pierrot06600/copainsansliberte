import React from 'react';
import { getSlideImage } from '../utils/images';

interface SlideIllustrationProps {
  image?: string;
  title: string;
  caption?: string;
}

export const SlideIllustration: React.FC<SlideIllustrationProps> = ({
  image,
  title,
  caption = 'Illustration de discussion en classe',
}) => {
  const resolvedSrc = image ? getSlideImage(image) : undefined;

  if (resolvedSrc) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src={resolvedSrc}
          alt={title}
          className="h-72 w-full object-cover sm:h-80"
        />
        <figcaption className="px-4 py-3 text-center text-sm text-slate-600">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="flex h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-amber-50/40 p-6 text-center sm:h-80">
      <p className="text-base font-semibold text-slate-800">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{caption}</p>
    </div>
  );
};

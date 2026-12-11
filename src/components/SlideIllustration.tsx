import React from 'react';

const imageModules = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const slideImages: Record<string, string> = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => {
    const fileName = path.split('/').pop() || '';
    return [fileName, url];
  })
);

function getSlideImage(keyOrFileName?: string): string | undefined {
  if (!keyOrFileName) return undefined;

  if (slideImages[keyOrFileName]) {
    return slideImages[keyOrFileName];
  }

  const matchedEntry = Object.entries(slideImages).find(([fileName]) =>
    fileName.toLowerCase().includes(keyOrFileName.toLowerCase())
  );

  return matchedEntry ? matchedEntry[1] : undefined;
}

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
  const resolvedSrc = getSlideImage(image);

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

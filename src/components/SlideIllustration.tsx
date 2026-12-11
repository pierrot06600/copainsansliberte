import React from 'react';

const imageModules = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const slideImages: Record<string, string> = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => {
    const fileName = path.split('/').pop()?.toLowerCase() || '';
    return [fileName, url];
  })
);

function findImage(rawValue?: unknown): string | undefined {
  if (typeof rawValue !== 'string' || !rawValue.trim()) return undefined;

  // Extrait uniquement le nom du fichier (ex. "/src/assets/images/slide_cover.jpg" -> "slide_cover.jpg")
  const cleanName = decodeURIComponent(rawValue).split('/').pop()?.toLowerCase() || '';
  if (!cleanName) return undefined;

  if (slideImages[cleanName]) {
    return slideImages[cleanName];
  }

  // Recherche par correspondance partielle
  const found = Object.entries(slideImages).find(
    ([fileName]) => fileName.includes(cleanName) || cleanName.includes(fileName.replace(/\.[^.]+$/, ''))
  );

  return found ? found[1] : undefined;
}

export const SlideIllustration: React.FC<Record<string, any>> = (props) => {
  // Cherche dans toutes les props textuelles passées au composant (image, imageUrl, src, etc.)
  let resolvedSrc: string | undefined;
  for (const value of Object.values(props)) {
    resolvedSrc = findImage(value);
    if (resolvedSrc) break;
  }

  // En dernier recours, si aucune prop ne contient le nom du fichier, on affiche l'image de couverture
  const fallbackSrc =
    resolvedSrc ||
    slideImages['slide_cover_classroom_1796964969620.jpg'] ||
    Object.values(slideImages)[0];

  const title = props.title || props.alt || 'Illustration de discussion en classe';
  const caption = props.caption || 'Illustration de discussion en classe';

  if (fallbackSrc) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src={fallbackSrc}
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

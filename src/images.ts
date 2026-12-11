const imageModules = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export const slideImages: Record<string, string> = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => {
    const fileName = path.split('/').pop() || '';
    return [fileName, url];
  })
);

export function getSlideImage(keyOrFileName: string): string | undefined {
  if (!keyOrFileName) return undefined;

  // Si un chemin ou nom de fichier exact correspond
  if (slideImages[keyOrFileName]) {
    return slideImages[keyOrFileName];
  }

  // Recherche par mot-clé (ex. "cover", "freedom", "friendship", "personal_space", "blackmail", "trusted_adult")
  const matchedEntry = Object.entries(slideImages).find(([fileName]) =>
    fileName.toLowerCase().includes(keyOrFileName.toLowerCase())
  );

  return matchedEntry ? matchedEntry[1] : undefined;
}

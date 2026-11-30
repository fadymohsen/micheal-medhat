'use client';

import { useLightbox } from './Lightbox';
import { assetSrc } from '@/lib/data';

interface GalleryFigureProps {
  src: string;
  caption: string;
  alt?: string;
  lightboxAlt?: string;
}

export default function GalleryFigure({ src, caption, alt, lightboxAlt }: GalleryFigureProps) {
  const { open } = useLightbox();
  const resolved = assetSrc(src);
  if (!resolved) return null;

  const modalCaption = lightboxAlt || caption || 'Project artwork';
  const imgAlt = alt || caption || 'Project artwork';

  return (
    <figure className="gallery-figure">
      <button
        type="button"
        aria-label="Enlarge project artwork"
        onClick={() => open(resolved, modalCaption)}
      >
        <img
          src={resolved}
          alt={imgAlt}
          loading="lazy"
        />
      </button>
      <figcaption>{caption || 'ORIGINAL PROJECT IMAGE · EXTRACTED VISUAL ASSET'}</figcaption>
    </figure>
  );
}

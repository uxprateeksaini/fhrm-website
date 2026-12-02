import type { GalleryId, GalleryItem } from '@/lib/content-shared';

// Four-tile bento (styles in pages/_people.scss); photos are uploaded as 640px-wide squares or larger
export function Gallery({ id, items }: { id: GalleryId; items: GalleryItem[] }) {
  return (
    <ul className={`gallery gallery--${id}`}>
      {items.map((it, i) => (
        <li key={i}>
          <img src={it.src} alt={it.alt} width="640" height="640" loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}

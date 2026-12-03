// Types shared by the website (server) and the admin panel (browser) for
// leaders, the People & Culture galleries and the About page milestones.

export type Photo = { src: string; path: string; width: number; height: number };

export type LeaderGroup = 'featured' | 'team';
export const LEADER_GROUPS: { value: LeaderGroup; label: string; description: string }[] = [
  { value: 'featured', label: 'Featured', description: 'Large profile at the top, with the photo and the full biography' },
  { value: 'team', label: 'Leadership team', description: 'A card in the team grid; “See more” opens the full biography' },
];

export type Leader = {
  id: string;
  name: string;
  role: string;
  group: LeaderGroup;
  bio: string; // rich text HTML
  linkedin: string;
  photo: Photo | null;
  visible: boolean;
  order: number;
};

export type GalleryItem = { src: string; alt: string; path: string };
export type GalleryId = 'workplace' | 'events';
export const GALLERIES: { id: GalleryId; title: string; where: string }[] = [
  { id: 'workplace', title: 'Our Workplace', where: 'People & Culture page, below “Our Workplace”' },
  { id: 'events', title: 'Events & Celebrations', where: 'People & Culture page, “Life at FHRM” band' },
];
// The page layout is a four-tile bento, so each gallery has exactly four photos
export const GALLERY_SIZE = 4;

export type Milestone = {
  id: string;
  year: string;
  title: string;
  text: string;
  visible: boolean;
  order: number;
};

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

// Anchor id for a leader on the Leadership page (e.g. #vickram-bindra)
export const slug = (name: string) =>
  name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-');

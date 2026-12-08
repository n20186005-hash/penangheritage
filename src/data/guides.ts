import { pathForLang, type Lang } from '../i18n/ui';
import culture from './guide-culture.json';
import museums from './guide-museums.json';
import streets from './guide-streets.json';
import photos from './guide-photos.json';

interface LocalGuide {
  name: string;
  area: string;
  tagline: string;
  intro: string;
  highlights: string;
  hours: string;
  fee: string;
  transport: string;
  operator?: string;
  route: string[];
  tips: string;
  photo: string;
  stay: string;
  faq: string[][];
}

interface GuidePhoto {
  src: string;
  source: string;
  credit?: string;
}

export type Guide = Record<Lang, LocalGuide> & {
  slug: string;
  mapName: string;
  source: string;
  rating?: { value: number; count: number; date: string; url: string };
  image?: GuidePhoto;
};

const imageBySlug: Record<string, GuidePhoto> = photos;
export const guideGroups: Guide[][] = [culture, museums, streets].map((group: Guide[]) =>
  group.map((guide) => ({ ...guide, image: imageBySlug[guide.slug] }))
);
export const guides = guideGroups.flat();

export function guidePath(lang: Lang, slug?: string) {
  return `${pathForLang(lang)}nearby/${slug ? `${slug}/` : ''}`;
}

export function guideMap(guide: Guide) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(guide.mapName)}`;
}

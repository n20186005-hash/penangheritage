import { pathForLang, type Lang } from '../i18n/ui';
import culture from './guide-culture.json';
import museums from './guide-museums.json';
import streets from './guide-streets.json';
import photos from './guide-photos.json';
import extraPhotos from './guide-photo-extras.json';
import ratingSnapshots from './guide-ratings.json';

interface LocalGuide {
  name: string;
  area: string;
  tagline: string;
  intro: string;
  highlights: string;
  category: string;
  visitDuration: string;
  visitPlan: string;
  culture: string;
  cautions: string;
  history: string;
  architecture: string;
  observation: string;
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
  caption?: Record<Lang, string>;
}

interface GuideRating {
  value: number;
  count: number;
  date: string;
  url: string;
  directGoogleMaps?: boolean;
  placeId?: string;
}

export type Guide = Record<Lang, LocalGuide> & {
  slug: string;
  mapName: string;
  mapPlaceId?: string;
  source: string;
  rating?: GuideRating;
  operatorSource?: string;
  visitLinks?: { kind: string; url: string }[];
  routeStops?: (string | null)[];
  heritageSource?: string;
  image?: GuidePhoto;
  extraPhotos?: GuidePhoto[];
};

const imageBySlug: Record<string, GuidePhoto> = photos;
const extrasBySlug: Record<string, GuidePhoto[]> = extraPhotos;
const ratingBySlug: Record<string, GuideRating> = ratingSnapshots;
export const guideGroups: Guide[][] = [culture, museums, streets].map((group: Guide[]) =>
  group.map((guide) => ({ ...guide, rating: ratingBySlug[guide.slug] ?? guide.rating, image: imageBySlug[guide.slug], extraPhotos: extrasBySlug[guide.slug] }))
);
export const guides = guideGroups.flat();

export function guidePath(lang: Lang, slug?: string) {
  return `${pathForLang(lang)}nearby/${slug ? `${slug}/` : ''}`;
}

export function guideMap(guide: Guide) {
  if (guide.rating?.directGoogleMaps) return guide.rating.url;
  const exactPlace = guide.mapPlaceId ? `&query_place_id=${encodeURIComponent(guide.mapPlaceId)}` : '';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(guide.mapName)}${exactPlace}`;
}

export function guideDirections(guide: Guide) {
  const placeId = guide.rating?.placeId ?? guide.mapPlaceId;
  const exactPlace = placeId ? `&destination_place_id=${encodeURIComponent(placeId)}` : '';
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(guide.mapName)}${exactPlace}&dir_action=navigate`;
}

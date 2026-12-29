import type { TranslationKey } from '../i18n/translations';
import type { FilterId } from '../store/useBoothStore';

export interface FilterPreset {
  id: FilterId;
  nameKey: TranslationKey;
  swatchColor: string;
}

export const FILTER_PRESETS: readonly FilterPreset[] = [
  { id: 'original', nameKey: 'filters.original', swatchColor: '#E3E2DF' },
  { id: 'warm-film', nameKey: 'filters.warmFilm', swatchColor: '#F3C583' },
  { id: 'soft-pastel', nameKey: 'filters.softPastel', swatchColor: '#E9D8F5' },
  { id: 'retro-bw', nameKey: 'filters.retroBw', swatchColor: '#575652' },
  { id: 'peachy', nameKey: 'filters.peachy', swatchColor: '#FFB38E' },
] as const;

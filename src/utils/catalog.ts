import { stylesCatalog } from '../data/styles';

export const styleCategories = Array.from(
  new Set(stylesCatalog.flatMap((style) => style.categories)),
).sort((a, b) => a.localeCompare(b));

export const eraBuckets = Array.from(new Set(stylesCatalog.map((style) => style.era))).sort((a, b) => a.localeCompare(b));

import { CATEGORIES } from '../data/categories';
import { CategoryFilter, CategoryId, PromptCode } from '../types/catalog';

export const DEFAULT_PROMPT_SUBJECT = 'Retrato de uma pessoa em ambiente urbano';

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface FilterOptions {
  searchQuery: string;
  activeCategory: CategoryFilter;
  onlyFavorites: boolean;
  favorites: Set<string> | string[];
  categoryLabels?: Record<CategoryId, string>;
}

export function filterCodes(codes: PromptCode[], options: FilterOptions): PromptCode[] {
  const { searchQuery, activeCategory, onlyFavorites, favorites, categoryLabels } = options;
  const favSet = favorites instanceof Set ? favorites : new Set(favorites);
  const normalizedQuery = normalizeText(searchQuery);

  const labelMap: Record<CategoryId, string> =
    categoryLabels ??
    CATEGORIES.reduce(
      (acc, cat) => {
        acc[cat.id] = cat.label;
        return acc;
      },
      {} as Record<CategoryId, string>
    );

  return codes.filter((item) => {
    if (onlyFavorites && !favSet.has(item.id)) {
      return false;
    }

    if (activeCategory !== 'tudo' && item.category !== activeCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeText(
      `${item.code} ${labelMap[item.category] ?? ''} ${item.description}`
    );
    return haystack.includes(normalizedQuery);
  });
}

export function getCategoryCounts(codes: PromptCode[]): Record<CategoryId, number> {
  const counts = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.id] = 0;
      return acc;
    },
    {} as Record<CategoryId, number>
  );

  for (const item of codes) {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
  }

  return counts;
}

export function buildCombinedPrompt(subject: string, selectedCodes: PromptCode[]): string {
  const cleanSubject = subject.trim();
  const codeTokens = selectedCodes.map((c) => c.code);
  if (!cleanSubject && codeTokens.length === 0) {
    return '';
  }
  if (!cleanSubject) {
    return codeTokens.join(' ');
  }
  if (codeTokens.length === 0) {
    return cleanSubject;
  }
  return `${cleanSubject} ${codeTokens.join(' ')}`;
}

import { RotateCcw, Star } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { CategoryFilter } from '../types/catalog';

interface StatusBarProps {
  visibleCount: number;
  totalCount: number;
  activeCategory: CategoryFilter;
  onlyFavorites: boolean;
  searchQuery: string;
  onResetAll: () => void;
}

export function StatusBar({
  visibleCount,
  totalCount,
  activeCategory,
  onlyFavorites,
  searchQuery,
  onResetAll,
}: StatusBarProps) {
  const hasFilters = activeCategory !== 'tudo' || onlyFavorites || searchQuery.trim().length > 0;
  const activeMeta = activeCategory !== 'tudo' ? CATEGORY_MAP[activeCategory] : null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#9ea4b2]">
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="tabular-nums">
          Mostrando <strong className="font-semibold text-white font-mono">{visibleCount}</strong> de{' '}
          <span className="font-mono">{totalCount}</span> códigos
        </p>

        {activeMeta && (
          <span
            style={{ backgroundColor: activeMeta.badgeBg, color: activeMeta.badgeText }}
            className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
          >
            {activeMeta.label}
          </span>
        )}

        {onlyFavorites && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-400">
            <Star className="w-3 h-3 fill-amber-400" aria-hidden="true" />
            Favoritos
          </span>
        )}
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={onResetAll}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ea4b2] hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Restaurar todos</span>
        </button>
      )}
    </div>
  );
}

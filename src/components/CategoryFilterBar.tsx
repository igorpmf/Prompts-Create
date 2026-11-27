import { CATEGORIES } from '../data/categories';
import { CategoryFilter, CategoryId } from '../types/catalog';

interface CategoryFilterBarProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  counts: Record<CategoryId, number>;
}

export function CategoryFilterBar({
  activeCategory,
  onSelectCategory,
  counts,
}: CategoryFilterBarProps) {
  const isAllActive = activeCategory === 'tudo';

  return (
    <nav aria-label="Filtrar por categoria" className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => onSelectCategory('tudo')}
        aria-pressed={isAllActive}
        className={`h-8 px-4 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none ${
          isAllActive
            ? 'bg-white text-[#0d0e12] ring-2 ring-white ring-offset-2 ring-offset-[#0d0e12]'
            : 'bg-[#16181d] border border-[#22252e] text-[#9ea4b2] hover:text-white hover:border-[#383d49]'
        }`}
      >
        tudo
      </button>

      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category.id;
        const count = counts[category.id] ?? 0;

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(isActive ? 'tudo' : category.id)}
            aria-pressed={isActive}
            style={
              isActive
                ? {
                    backgroundColor: category.pillBg,
                    color: category.pillText,
                  }
                : undefined
            }
            className={`h-8 px-4 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-all cursor-pointer focus-visible:outline-none ${
              isActive
                ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0d0e12]'
                : 'bg-[#16181d] border border-[#22252e] text-[#d0d5df] hover:text-white hover:border-[#383d49]'
            }`}
          >
            <span>{category.label}</span>
            {!isActive && (
              <span className="font-mono text-[11px] font-medium text-[#717887] tabular-nums">
                ({count})
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

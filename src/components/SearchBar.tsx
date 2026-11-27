import { useEffect, useRef } from 'react';
import { Search, Star, X } from 'lucide-react';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onlyFavorites: boolean;
  onToggleFavorites: () => void;
  favoritesCount: number;
}

export function SearchBar({
  query,
  onQueryChange,
  onlyFavorites,
  onToggleFavorites,
  favoritesCount,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInputFocused =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (event.key === '/' && !isInputFocused) {
        event.preventDefault();
        inputRef.current?.focus();
      } else if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        if (query) {
          onQueryChange('');
        } else {
          inputRef.current?.blur();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [query, onQueryChange]);

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <div className="relative flex-1">
        <Search
          className="w-4 h-4 text-[#717887] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Buscar"
          aria-label="Buscar códigos, categorias ou descrições"
          className="w-full h-11 pl-11 pr-10 rounded-xl bg-[#16181d] border border-[#22252e] text-[#e8ebf0] placeholder-[#717887] text-sm focus:outline-none focus:border-[#383d49] focus:bg-[#1a1c23] transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              onQueryChange('');
              inputRef.current?.focus();
            }}
            aria-label="Limpar busca"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-[#9ea4b2] hover:text-white hover:bg-[#22252e] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={onToggleFavorites}
        aria-pressed={onlyFavorites}
        aria-label={
          onlyFavorites
            ? `Desativar filtro de favoritos (${favoritesCount})`
            : `Filtrar favoritos (${favoritesCount})`
        }
        className={`h-11 px-4 rounded-xl border text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
          onlyFavorites
            ? 'bg-amber-500/15 border-amber-500 text-amber-400'
            : 'bg-[#16181d] border-[#22252e] text-[#e8ebf0] hover:bg-[#1a1c23] hover:border-[#383d49]'
        }`}
      >
        <Star
          className={`w-4 h-4 ${onlyFavorites ? 'fill-amber-400 text-amber-400' : 'text-[#9ea4b2]'}`}
          aria-hidden="true"
        />
        <span>favoritos</span>
        {favoritesCount > 0 && (
          <span
            className={`font-mono text-xs tabular-nums px-1.5 py-0.5 rounded-md ${
              onlyFavorites ? 'bg-amber-500/20 text-amber-300' : 'bg-[#22252e] text-[#9ea4b2]'
            }`}
          >
            {favoritesCount}
          </span>
        )}
      </button>
    </div>
  );
}

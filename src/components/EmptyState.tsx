import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  onClearFilters: () => void;
}

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="rounded-2xl bg-[#15171d] border border-[#22252e] px-6 py-14 text-center max-w-md mx-auto my-8">
      <div className="w-12 h-12 rounded-full bg-[#1a1c23] border border-[#22252e] flex items-center justify-center mx-auto mb-4">
        <SearchX className="w-5 h-5 text-[#9ea4b2]" aria-hidden="true" />
      </div>
      <h2 className="text-base font-semibold text-white">Nenhum código encontrado</h2>
      <p className="mt-1.5 text-sm text-[#9ea4b2]">
        Tente outro termo de busca ou remova os filtros aplicados.
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-5 h-10 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0d0e12] text-xs font-bold transition-colors cursor-pointer"
      >
        Limpar filtros
      </button>
    </div>
  );
}

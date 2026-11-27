import { useEffect } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, Plus, Star, X } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { PromptCode } from '../types/catalog';

interface ImageLightboxProps {
  item: PromptCode | null;
  hasPrev: boolean;
  hasNext: boolean;
  isFavorite: boolean;
  isInBuilder: boolean;
  isCopied: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onCopy: (item: PromptCode) => void;
  onToggleFavorite: (id: string) => void;
  onToggleBuilder: (id: string) => void;
}

export function ImageLightbox({
  item,
  hasPrev,
  hasNext,
  isFavorite,
  isInBuilder,
  isCopied,
  onClose,
  onPrev,
  onNext,
  onCopy,
  onToggleFavorite,
  onToggleBuilder,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && hasNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, hasPrev, hasNext, onClose, onPrev, onNext]);

  if (!item) return null;

  const category = CATEGORY_MAP[item.category];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada de ${item.code}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Desktop previous button */}
      {hasPrev && (
        <button
          type="button"
          onClick={onPrev}
          aria-label="Código anterior"
          className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#15171d]/90 border border-[#2d3240] text-white hover:bg-[#1f232c] hover:border-[#4b5266] items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#15171d] border border-[#22252e] overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/3] w-full bg-[#0d0e12] overflow-hidden">
          <img
            src={item.image}
            alt={`Exemplo ampliado do comando ${item.code}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-mono text-xl sm:text-2xl font-bold text-white">{item.code}</h2>
              <span
                style={{ backgroundColor: category.badgeBg, color: category.badgeText }}
                className="px-3 py-1 rounded-full text-xs font-semibold"
              >
                {category.label}
              </span>
            </div>

            {/* Mobile navigation controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                disabled={!hasPrev}
                aria-label="Anterior"
                className="w-9 h-9 rounded-lg bg-[#16181d] border border-[#22252e] text-white disabled:opacity-35 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!hasNext}
                aria-label="Próximo"
                className="w-9 h-9 rounded-lg bg-[#16181d] border border-[#22252e] text-white disabled:opacity-35 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#9ea4b2]">{item.description}</p>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onCopy(item)}
              className="h-10 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0d0e12] text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{isCopied ? 'Copiado!' : `Copiar ${item.code}`}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBuilder(item.id)}
              className={`h-10 px-4 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                isInBuilder
                  ? 'bg-amber-500/15 border-amber-500 text-amber-400'
                  : 'bg-[#16181d] border-[#22252e] text-[#e8ebf0] hover:bg-[#1a1c23] hover:border-[#383d49]'
              }`}
            >
              {isInBuilder ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{isInBuilder ? 'Adicionado ao Prompt' : '+ Adicionar ao Prompt'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(item.id)}
              className={`h-10 px-4 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-amber-500/15 border-amber-500 text-amber-400'
                  : 'bg-[#16181d] border-[#22252e] text-[#e8ebf0] hover:bg-[#1a1c23] hover:border-[#383d49]'
              }`}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
              <span>{isFavorite ? 'Favoritado' : 'Favoritar'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop next button */}
      {hasNext && (
        <button
          type="button"
          onClick={onNext}
          aria-label="Próximo código"
          className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#15171d]/90 border border-[#2d3240] text-white hover:bg-[#1f232c] hover:border-[#4b5266] items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

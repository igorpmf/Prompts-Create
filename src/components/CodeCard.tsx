import { useState } from 'react';
import { Camera, Check, Copy, Maximize2, Plus, Star } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { PromptCode } from '../types/catalog';

interface CodeCardProps {
  item: PromptCode;
  isFavorite: boolean;
  isInBuilder: boolean;
  isCopied: boolean;
  onCopy: (item: PromptCode) => void;
  onToggleFavorite: (id: string) => void;
  onToggleBuilder: (id: string) => void;
  onOpenLightbox: (item: PromptCode) => void;
}

export function CodeCard({
  item,
  isFavorite,
  isInBuilder,
  isCopied,
  onCopy,
  onToggleFavorite,
  onToggleBuilder,
  onOpenLightbox,
}: CodeCardProps) {
  const [imgError, setImgError] = useState(false);
  const category = CATEGORY_MAP[item.category];

  return (
    <article
      data-testid={`code-card-${item.id}`}
      className="group rounded-xl bg-[#15171d] border border-[#22252e] hover:bg-[#181b22] hover:border-[#383d4c] transition-all duration-200 overflow-hidden flex flex-col"
    >
      {/* Top 4:3 Example Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101218]">
        {!imgError ? (
          <img
            src={item.image}
            alt={`Exemplo visual do comando ${item.code}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#191c25] to-[#111319] p-4 text-center">
            <Camera className="w-7 h-7 text-[#717887]" aria-hidden="true" />
            <span className="font-mono text-xs text-[#9ea4b2]">{item.code}</span>
          </div>
        )}

        {/* Click target to open Lightbox */}
        <button
          type="button"
          onClick={() => onOpenLightbox(item)}
          aria-label={`Ampliar exemplo de ${item.code}`}
          className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500"
        />

        {/* Subtle top & bottom scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 via-black/15 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 via-black/15 to-transparent z-10"
        />

        {/* Category badge (top-left) */}
        <span
          style={{ backgroundColor: category.badgeBg, color: category.badgeText }}
          className="pointer-events-none absolute top-3 left-3 z-20 px-3 py-1 rounded-full text-[11px] font-semibold leading-none shadow-sm"
        >
          {category.label}
        </span>

        {/* Action circular buttons (top-right) */}
        <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleBuilder(item.id)}
            aria-pressed={isInBuilder}
            aria-label={
              isInBuilder
                ? `Remover ${item.code} do construtor de prompt`
                : `Adicionar ${item.code} ao construtor de prompt`
            }
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              isInBuilder
                ? 'bg-amber-500 border-amber-400 text-[#0d0e12]'
                : 'bg-black/55 border-white/15 text-white hover:bg-black/75 hover:border-white/30'
            }`}
          >
            {isInBuilder ? <Check className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remover ${item.code} dos favoritos`
                : `Adicionar ${item.code} aos favoritos`
            }
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              isFavorite
                ? 'bg-amber-500/25 border-amber-400/70 text-amber-400'
                : 'bg-black/55 border-white/15 text-white hover:bg-black/75 hover:border-white/30'
            }`}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>
        </div>

        {/* Hover Ampliar badge (bottom-right) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <Maximize2 className="w-3 h-3" />
          <span>Ampliar</span>
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onCopy(item)}
              aria-label={`Copiar código ${item.code}`}
              className="font-mono text-lg font-bold text-white tracking-tight text-left hover:text-amber-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {item.code}
            </button>

            <button
              type="button"
              onClick={() => onCopy(item)}
              aria-label={`Copiar ${item.code}`}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer shrink-0 ${
                isCopied
                  ? 'bg-amber-500/15 text-amber-400'
                  : 'text-[#717887] hover:text-[#e8ebf0] hover:bg-[#22252e]'
              }`}
            >
              {isCopied ? (
                <>
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" aria-hidden="true" />
                  <span>copiar</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onCopy(item)}
            className="mt-2 w-full text-left text-[13px] leading-relaxed text-[#9ea4b2] hover:text-[#c7ccd8] transition-colors cursor-pointer"
          >
            {item.description}
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-[#22252e] flex items-center justify-between gap-2 text-[10.5px] font-mono text-[#717887]">
          <span className="whitespace-nowrap">clique no texto para copiar</span>
          <span className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:inline">
            clique na foto para ampliar
          </span>
        </div>
      </div>
    </article>
  );
}

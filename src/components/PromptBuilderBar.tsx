import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Trash2, X } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { PromptCode } from '../types/catalog';
import { buildCombinedPrompt } from '../utils/catalogLogic';

interface PromptBuilderBarProps {
  selectedCodes: PromptCode[];
  subject: string;
  onSubjectChange: (value: string) => void;
  onRemoveCode: (id: string) => void;
  onClearAll: () => void;
  onCopyPrompt: (promptText: string) => void;
}

export function PromptBuilderBar({
  selectedCodes,
  subject,
  onSubjectChange,
  onRemoveCode,
  onClearAll,
  onCopyPrompt,
}: PromptBuilderBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (selectedCodes.length === 0) {
    return null;
  }

  const combinedPrompt = buildCombinedPrompt(subject, selectedCodes);

  return (
    <aside
      aria-label="Construtor de Prompt"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#22252e] bg-[#15171d]/95 backdrop-blur-xl shadow-[0_-12px_40px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
            <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums shrink-0">
              {selectedCodes.length}{' '}
              {selectedCodes.length === 1 ? 'código selecionado' : 'códigos selecionados'}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {selectedCodes.map((item) => {
                const cat = CATEGORY_MAP[item.category];
                return (
                  <span
                    key={item.id}
                    style={{ backgroundColor: cat.badgeBg, color: cat.badgeText }}
                    className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full font-mono text-[11px] font-medium"
                  >
                    <span>{item.code}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveCode(item.id)}
                      aria-label={`Remover ${item.code} do prompt`}
                      className="w-4 h-4 rounded-full hover:bg-black/25 flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClearAll}
              className="h-9 px-3 rounded-lg bg-[#16181d] border border-[#22252e] hover:border-[#383d49] text-xs font-medium text-[#9ea4b2] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Limpar</span>
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              className="h-9 px-3 rounded-lg bg-[#16181d] border border-[#22252e] hover:border-[#383d49] text-xs font-medium text-[#e8ebf0] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {isExpanded ? (
                <>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Recolher</span>
                </>
              ) : (
                <>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Expandir</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onCopyPrompt(combinedPrompt)}
              className="h-9 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0d0e12] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copiar Prompt Completo</span>
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="pt-2 border-t border-[#22252e] grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="prompt-subject-input"
                className="block text-[11px] font-medium text-[#9ea4b2] mb-1.5"
              >
                Assunto principal do prompt
              </label>
              <input
                id="prompt-subject-input"
                type="text"
                value={subject}
                onChange={(e) => onSubjectChange(e.target.value)}
                placeholder="Descreva o assunto principal..."
                className="w-full h-10 px-3.5 rounded-lg bg-[#16181d] border border-[#22252e] text-sm text-[#e8ebf0] placeholder-[#717887] focus:outline-none focus:border-[#383d49] focus:bg-[#1a1c23]"
              />
            </div>

            <div>
              <span className="block text-[11px] font-medium text-[#9ea4b2] mb-1.5">
                Pré-visualização combinada
              </span>
              <div className="min-h-10 px-3.5 py-2 rounded-lg bg-[#0d0e12] border border-[#22252e] font-mono text-xs text-amber-300 break-words">
                {combinedPrompt}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

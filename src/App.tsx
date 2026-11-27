import { useCallback, useEffect, useMemo, useState } from 'react';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { CodeCard } from './components/CodeCard';
import { EmptyState } from './components/EmptyState';
import { ImageLightbox } from './components/ImageLightbox';
import { PromptBuilderBar } from './components/PromptBuilderBar';
import { SearchBar } from './components/SearchBar';
import { StatusBar } from './components/StatusBar';
import { Toast } from './components/Toast';
import { PROMPT_CODES } from './data/codes';
import { CategoryFilter, PromptCode } from './types/catalog';
import {
  DEFAULT_PROMPT_SUBJECT,
  filterCodes,
  getCategoryCounts,
} from './utils/catalogLogic';

const FAVORITES_STORAGE_KEY = 'chatgpt_image_codes_favorites_v1';

function loadStoredFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('tudo');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => loadStoredFavorites());
  const [builderIds, setBuilderIds] = useState<string[]>([]);
  const [promptSubject, setPromptSubject] = useState(DEFAULT_PROMPT_SUBJECT);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 1600);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);
  const builderSet = useMemo(() => new Set(builderIds), [builderIds]);
  const categoryCounts = useMemo(() => getCategoryCounts(PROMPT_CODES), []);

  const filteredCodes = useMemo(
    () =>
      filterCodes(PROMPT_CODES, {
        searchQuery,
        activeCategory,
        onlyFavorites,
        favorites: favoriteSet,
      }),
    [searchQuery, activeCategory, onlyFavorites, favoriteSet]
  );

  const selectedBuilderCodes = useMemo(() => {
    const byId = new Map(PROMPT_CODES.map((c) => [c.id, c]));
    return builderIds.map((id) => byId.get(id)).filter((c): c is PromptCode => Boolean(c));
  }, [builderIds]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredCodes.findIndex((c) => c.id === lightboxId);
  }, [lightboxId, filteredCodes]);

  const lightboxItem = lightboxIndex >= 0 ? filteredCodes[lightboxIndex] : null;

  const handleCopyCode = useCallback(async (item: PromptCode) => {
    await writeClipboard(item.code);
    setCopiedId(item.id);
    setToastMessage(`${item.code} copiado!`);
  }, []);

  const handleCopyPrompt = useCallback(async (promptText: string) => {
    if (!promptText) return;
    await writeClipboard(promptText);
    setToastMessage('Prompt completo copiado!');
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((existing) => existing !== id) : [...prev, id]
    );
  }, []);

  const handleToggleBuilder = useCallback((id: string) => {
    setBuilderIds((prev) =>
      prev.includes(id) ? prev.filter((existing) => existing !== id) : [...prev, id]
    );
  }, []);

  const handleResetAll = useCallback(() => {
    setSearchQuery('');
    setActiveCategory('tudo');
    setOnlyFavorites(false);
  }, []);

  const handlePrevLightbox = useCallback(() => {
    if (lightboxIndex > 0) {
      setLightboxId(filteredCodes[lightboxIndex - 1].id);
    }
  }, [lightboxIndex, filteredCodes]);

  const handleNextLightbox = useCallback(() => {
    if (lightboxIndex >= 0 && lightboxIndex < filteredCodes.length - 1) {
      setLightboxId(filteredCodes[lightboxIndex + 1].id);
    }
  }, [lightboxIndex, filteredCodes]);

  return (
    <div className="min-h-screen flex flex-col">
      <main
        className={`max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 ${
          selectedBuilderCodes.length > 0 ? 'pb-36' : 'pb-16'
        } space-y-5`}
      >
        <SearchBar
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={() => setOnlyFavorites((prev) => !prev)}
          favoritesCount={favoriteIds.length}
        />

        <CategoryFilterBar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          counts={categoryCounts}
        />

        <StatusBar
          visibleCount={filteredCodes.length}
          totalCount={PROMPT_CODES.length}
          activeCategory={activeCategory}
          onlyFavorites={onlyFavorites}
          searchQuery={searchQuery}
          onResetAll={handleResetAll}
        />

        {filteredCodes.length > 0 ? (
          <section
            aria-label="Catálogo de códigos"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredCodes.map((item) => (
              <CodeCard
                key={item.id}
                item={item}
                isFavorite={favoriteSet.has(item.id)}
                isInBuilder={builderSet.has(item.id)}
                isCopied={copiedId === item.id}
                onCopy={handleCopyCode}
                onToggleFavorite={handleToggleFavorite}
                onToggleBuilder={handleToggleBuilder}
                onOpenLightbox={(selected) => setLightboxId(selected.id)}
              />
            ))}
          </section>
        ) : (
          <EmptyState onClearFilters={handleResetAll} />
        )}
      </main>

      <ImageLightbox
        item={lightboxItem}
        hasPrev={lightboxIndex > 0}
        hasNext={lightboxIndex >= 0 && lightboxIndex < filteredCodes.length - 1}
        isFavorite={lightboxItem ? favoriteSet.has(lightboxItem.id) : false}
        isInBuilder={lightboxItem ? builderSet.has(lightboxItem.id) : false}
        isCopied={lightboxItem ? copiedId === lightboxItem.id : false}
        onClose={() => setLightboxId(null)}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
        onCopy={handleCopyCode}
        onToggleFavorite={handleToggleFavorite}
        onToggleBuilder={handleToggleBuilder}
      />

      <PromptBuilderBar
        selectedCodes={selectedBuilderCodes}
        subject={promptSubject}
        onSubjectChange={setPromptSubject}
        onRemoveCode={handleToggleBuilder}
        onClearAll={() => setBuilderIds([])}
        onCopyPrompt={handleCopyPrompt}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES } from '../data/categories';
import { PROMPT_CODES } from '../data/codes';
import {
  buildCombinedPrompt,
  DEFAULT_PROMPT_SUBJECT,
  filterCodes,
  getCategoryCounts,
  normalizeText,
} from './catalogLogic';

test('catalog contains exactly 184 unique codes across 11 categories', () => {
  assert.equal(CATEGORIES.length, 11);
  assert.equal(PROMPT_CODES.length, 184);

  const ids = new Set(PROMPT_CODES.map((c) => c.id));
  const codes = new Set(PROMPT_CODES.map((c) => c.code));
  assert.equal(ids.size, 184);
  assert.equal(codes.size, 184);

  const counts = getCategoryCounts(PROMPT_CODES);
  assert.deepEqual(counts, {
    'camera-angulos': 21,
    enquadramento: 25,
    'looks-cinema': 16,
    luz: 24,
    'produto-anuncio': 10,
    'acao-movimento': 10,
    surreal: 10,
    'foto-editorial': 17,
    bastidores: 10,
    experimentos: 26,
    extras: 15,
  });
});

test('normalizeText strips diacritics and lowercases consistently', () => {
  assert.equal(normalizeText('Câmera e ângulos'), 'camera e angulos');
  assert.equal(normalizeText('  Iluminação DRAMÁTICA  '), 'iluminacao dramatica');
});

test('filterCodes supports accent-insensitive search across code, category, and description', () => {
  const byCode = filterCodes(PROMPT_CODES, {
    searchQuery: 'lowangle',
    activeCategory: 'tudo',
    onlyFavorites: false,
    favorites: [],
  });
  assert.equal(byCode.length, 1);
  assert.equal(byCode[0].code, '/lowangle');

  const byCategoryAccentless = filterCodes(PROMPT_CODES, {
    searchQuery: 'angulos',
    activeCategory: 'tudo',
    onlyFavorites: false,
    favorites: [],
  });
  assert.ok(byCategoryAccentless.length >= 21);

  const byDescription = filterCodes(PROMPT_CODES, {
    searchQuery: 'latte',
    activeCategory: 'tudo',
    onlyFavorites: false,
    favorites: [],
  });
  assert.equal(byDescription.length, 0);

  const byDescriptionMatch = filterCodes(PROMPT_CODES, {
    searchQuery: 'imponente',
    activeCategory: 'tudo',
    onlyFavorites: false,
    favorites: [],
  });
  assert.equal(byDescriptionMatch[0].code, '/lowangle');
});

test('filterCodes intersects category and favorites correctly', () => {
  const favs = new Set(['lowangle', 'goldenhour']);
  const onlyFavs = filterCodes(PROMPT_CODES, {
    searchQuery: '',
    activeCategory: 'tudo',
    onlyFavorites: true,
    favorites: favs,
  });
  assert.equal(onlyFavs.length, 2);

  const favsInLuz = filterCodes(PROMPT_CODES, {
    searchQuery: '',
    activeCategory: 'luz',
    onlyFavorites: true,
    favorites: favs,
  });
  assert.equal(favsInLuz.length, 1);
  assert.equal(favsInLuz[0].code, '/goldenhour');
});

test('buildCombinedPrompt formats subject and selected codes cleanly', () => {
  const selected = PROMPT_CODES.filter((c) => c.id === 'lowangle' || c.id === 'goldenhour');
  assert.equal(
    buildCombinedPrompt(DEFAULT_PROMPT_SUBJECT, selected),
    'Retrato de uma pessoa em ambiente urbano /lowangle /goldenhour'
  );
  assert.equal(buildCombinedPrompt('   ', selected), '/lowangle /goldenhour');
  assert.equal(buildCombinedPrompt('Cena noturna', []), 'Cena noturna');
});

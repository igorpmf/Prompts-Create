import { CategoryId, CategoryMeta } from '../types/catalog';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'camera-angulos',
    label: 'Câmera e ângulos',
    pillBg: '#ea580c',
    pillText: '#ffffff',
    badgeBg: '#392518',
    badgeText: '#e3914a',
  },
  {
    id: 'enquadramento',
    label: 'Enquadramento',
    pillBg: '#e8559e',
    pillText: '#ffffff',
    badgeBg: '#3d1c31',
    badgeText: '#e568ae',
  },
  {
    id: 'looks-cinema',
    label: 'Looks de cinema',
    pillBg: '#7952f5',
    pillText: '#ffffff',
    badgeBg: '#282046',
    badgeText: '#9d80f5',
  },
  {
    id: 'luz',
    label: 'Luz',
    pillBg: '#4076f6',
    pillText: '#ffffff',
    badgeBg: '#1a2747',
    badgeText: '#6895fa',
  },
  {
    id: 'produto-anuncio',
    label: 'Produto e anúncio',
    pillBg: '#2bbdf8',
    pillText: '#ffffff',
    badgeBg: '#143346',
    badgeText: '#38c2f8',
  },
  {
    id: 'acao-movimento',
    label: 'Ação e movimento',
    pillBg: '#2ec971',
    pillText: '#ffffff',
    badgeBg: '#133827',
    badgeText: '#34d399',
  },
  {
    id: 'surreal',
    label: 'Surreal',
    pillBg: '#ea580c',
    pillText: '#ffffff',
    badgeBg: '#392518',
    badgeText: '#e3914a',
  },
  {
    id: 'foto-editorial',
    label: 'Foto e editorial',
    pillBg: '#e8559e',
    pillText: '#ffffff',
    badgeBg: '#3d1c31',
    badgeText: '#e568ae',
  },
  {
    id: 'bastidores',
    label: 'Bastidores',
    pillBg: '#7952f5',
    pillText: '#ffffff',
    badgeBg: '#282046',
    badgeText: '#9d80f5',
  },
  {
    id: 'experimentos',
    label: 'Experimentos',
    pillBg: '#4076f6',
    pillText: '#ffffff',
    badgeBg: '#1a2747',
    badgeText: '#6895fa',
  },
  {
    id: 'extras',
    label: 'Extras',
    pillBg: '#2bbdf8',
    pillText: '#ffffff',
    badgeBg: '#143346',
    badgeText: '#38c2f8',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, category) => {
    acc[category.id] = category;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);

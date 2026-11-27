export type CategoryId =
  | 'camera-angulos'
  | 'enquadramento'
  | 'looks-cinema'
  | 'luz'
  | 'produto-anuncio'
  | 'acao-movimento'
  | 'surreal'
  | 'foto-editorial'
  | 'bastidores'
  | 'experimentos'
  | 'extras';

export type CategoryFilter = 'tudo' | CategoryId;

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  pillBg: string;
  pillText: string;
  badgeBg: string;
  badgeText: string;
}

export interface PromptCode {
  id: string;
  code: string;
  category: CategoryId;
  description: string;
  image: string;
}

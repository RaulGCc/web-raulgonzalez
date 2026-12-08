import es from './es';
import en from './en';
import type { Content, Lang } from './types';

export const langs: Lang[] = ['es', 'en'];
export const content: Record<Lang, Content> = { es, en };
export const getContent = (lang: Lang): Content => content[lang];
export type { Content, Lang };

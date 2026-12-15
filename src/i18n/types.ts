export type Lang = 'es' | 'en';
export const LANGS: readonly Lang[] = ['es', 'en'];

/** A piece of text in both languages. */
export type L = Record<Lang, string>;

export const homePath = (lang: Lang): string => (lang === 'es' ? '/' : '/en/');

import { fr } from './fr';

/**
 * Architecture i18n légère, prête pour l'anglais.
 * Pour ajouter une langue : dupliquez `fr.ts`, traduisez, puis ajoutez
 * l'entrée dans `locales` et changez `defaultLocale` (ou branchez un
 * sélecteur de langue).
 */
export const locales = { fr } as const;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'fr';

export function useI18n() {
  const locale = defaultLocale;
  return { locale, t: locales[locale] };
}

export type Dictionary = typeof fr;

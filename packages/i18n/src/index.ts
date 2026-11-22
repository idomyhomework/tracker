import { en, type Translations } from "./locales/en";
import { es } from "./locales/es";
import { ru } from "./locales/ru";
import type { Language } from "./language";

export {
  languages,
  type Language,
  isLanguage,
  detectLanguage,
} from "./language";
export type { Translations };

export const resources = {
  en: { translation: en },
  es: { translation: es },
  ru: { translation: ru },
} satisfies Record<Language, { translation: Translations }>;

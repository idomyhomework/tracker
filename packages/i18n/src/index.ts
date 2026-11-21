import { en, type Translations } from "./locales/en";
import { es } from "./locales/es";
import { ru } from "./locales/ru";

export const languages = ["en", "es", "ru"] as const;
export type Language = (typeof languages)[number];
export type { Translations };

export const resources = {
  en: { translation: en },
  es: { translation: es },
  ru: { translation: ru },
} satisfies Record<Language, { translation: Translations }>;

import { detectLanguage, isLanguage, type Language } from "@utp/i18n";

const STORAGE_KEY = "utp.language";

export function loadLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  return isLanguage(saved) ? saved : detectLanguage(navigator.languages);
}

export function saveLanguage(language: Language): void {
  localStorage.setItem(STORAGE_KEY, language);
}

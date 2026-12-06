import { detectLanguage, type Language } from "@utp/i18n";
import { repositories } from "./repositories";

export async function loadLanguage(): Promise<Language> {
  try {
    const { language } = await repositories.preferences.get();
    return language ?? detectLanguage(navigator.languages);
  } catch {
    // Storage unavailable (e.g. some private modes): the app must still start.
    return detectLanguage(navigator.languages);
  }
}

export async function saveLanguage(language: Language): Promise<void> {
  await repositories.preferences.update({ language });
}

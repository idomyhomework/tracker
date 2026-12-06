import type { Language } from "@utp/i18n";

export interface Preferences {
  /** null means "follow the device language". */
  language: Language | null;
}

export interface PreferencesRepository {
  /** Stored preferences, or defaults when nothing was saved yet. */
  get(): Promise<Preferences>;
  update(patch: Partial<Preferences>): Promise<Preferences>;
}

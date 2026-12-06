import type { Preferences, PreferencesRepository } from "../preferences";
import { PREFERENCES_ID, type UtpDatabase } from "./database";

const DEFAULT_PREFERENCES: Preferences = { language: null };

export function createDexiePreferencesRepository(
  db: UtpDatabase,
): PreferencesRepository {
  async function read(): Promise<Preferences> {
    const row = await db.preferences.get(PREFERENCES_ID);
    return row ? { language: row.language } : { ...DEFAULT_PREFERENCES };
  }

  return {
    get: read,

    update(patch) {
      return db.transaction("rw", db.preferences, async () => {
        const next: Preferences = { ...(await read()), ...patch };
        await db.preferences.put({ id: PREFERENCES_ID, ...next });
        return next;
      });
    },
  };
}

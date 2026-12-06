import type { Repositories } from "../repositories";
import { openDatabase } from "./database";
import { createDexiePreferencesRepository } from "./preferences";
import { createDexieProfileRepository } from "./profiles";

const DEFAULT_DB_NAME = "ultra-tracker-pro";

export interface DexieRepositoriesOptions {
  /** Separate database per test; the app uses the default. */
  dbName?: string;
  /** Injected clock for createdAt/updatedAt/deletedAt. */
  now?: () => number;
}

export function createDexieRepositories({
  dbName = DEFAULT_DB_NAME,
  now = Date.now,
}: DexieRepositoriesOptions = {}): Repositories {
  const db = openDatabase(dbName);
  return {
    profiles: createDexieProfileRepository(db, now),
    preferences: createDexiePreferencesRepository(db),
  };
}

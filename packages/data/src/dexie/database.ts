import Dexie, { type EntityTable } from "dexie";
import type { Preferences } from "../preferences";
import type { Profile } from "../profile";

export const PREFERENCES_ID = "device";

export interface PreferencesRow extends Preferences {
  id: typeof PREFERENCES_ID;
}

export type UtpDatabase = Dexie & {
  profiles: EntityTable<Profile, "id">;
  preferences: EntityTable<PreferencesRow, "id">;
};

export function openDatabase(name: string): UtpDatabase {
  const db = new Dexie(name) as UtpDatabase;
  // Schema v1. Never edit a released version: add
  // db.version(2).stores({...}).upgrade(...) below it.
  db.version(1).stores({
    profiles: "id",
    preferences: "id",
  });
  return db;
}

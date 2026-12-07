import "fake-indexeddb/auto";
import { createTestClock } from "../contract/clock";
import { runRepositoryContract } from "../contract/repositories.contract";
import { createDexieRepositories } from "./createDexieRepositories";
import { openDatabase } from "./database";

const START = Date.UTC(2026, 0, 1);

runRepositoryContract("dexie", async () => {
  const clock = createTestClock(START);
  const dbName = `test-${crypto.randomUUID()}`;
  const repositories = createDexieRepositories({ dbName, now: clock.now });
  const db = openDatabase(dbName);
  return {
    ...repositories,
    clock,
    storedProfile: async (id) => (await db.profiles.get(id)) ?? null,
  };
});

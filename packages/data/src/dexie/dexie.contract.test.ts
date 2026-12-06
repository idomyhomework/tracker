import "fake-indexeddb/auto";
import { createTestClock } from "../contract/clock";
import { runRepositoryContract } from "../contract/repositories.contract";
import { createDexieRepositories } from "./createDexieRepositories";

const START = Date.UTC(2026, 0, 1);

runRepositoryContract("dexie", async () => {
  const clock = createTestClock(START);
  const repositories = createDexieRepositories({
    dbName: `test-${crypto.randomUUID()}`,
    now: clock.now,
  });
  return { ...repositories, clock };
});
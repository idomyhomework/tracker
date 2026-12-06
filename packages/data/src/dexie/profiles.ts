import type { Profile, ProfileRepository } from "../profile";
import type { UtpDatabase } from "./database";

export function createDexieProfileRepository(
  db: UtpDatabase,
  now: () => number,
): ProfileRepository {
  async function findOwner(): Promise<Profile | null> {
    const owner = await db.profiles
      .filter((profile) => profile.isOwner && profile.deletedAt === null)
      .first();
    return owner ?? null;
  }

  return {
    getOwner: findOwner,

    saveOwner(data) {
      return db.transaction("rw", db.profiles, async () => {
        const existing = await findOwner();
        const time = now();
        const profile: Profile = existing
          ? { ...existing, ...data, updatedAt: time }
          : {
              ...data,
              id: crypto.randomUUID(),
              isOwner: true,
              createdAt: time,
              updatedAt: time,
              deletedAt: null,
            };
        await db.profiles.put(profile);
        return profile;
      });
    },

    async get(id) {
      const profile = await db.profiles.get(id);
      return profile && profile.deletedAt === null ? profile : null;
    },

    async remove(id) {
      const time = now();
      await db.profiles.update(id, { deletedAt: time, updatedAt: time });
    },
  };
}

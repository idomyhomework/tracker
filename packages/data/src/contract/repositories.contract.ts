import { beforeEach, describe, expect, it } from "vitest";
import type { Repositories } from "../repositories";
import type { TestClock } from "./clock";
import type { Profile, ProfileData } from "../profile";

export interface ContractEnv extends Repositories {
  clock: TestClock;
  /** Test-only: the stored row, soft-deleted or not, bypassing the repository. */
  storedProfile: (id: string) => Promise<Profile | null>;
}

const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const MINUTE = 60_000;

const owner: ProfileData = {
  sex: "female",
  birthDate: "1995-04-12",
  heightCm: 168,
  weightKg: 61.5,
  goal: "maintain",
};

export function runRepositoryContract(
  name: string,
  createEnv: () => Promise<ContractEnv>,
): void {
  describe(`${name}: repository contract`, () => {
    let env: ContractEnv;

    beforeEach(async () => {
      env = await createEnv();
    });

    describe("profiles", () => {
      it("keeps a removed Profile stored with deletedAt and a bumped updatedAt", async () => {
        const saved = await env.profiles.saveOwner(owner);
        env.clock.advance(MINUTE);

        await env.profiles.remove(saved.id);

        const removedAt = saved.createdAt + MINUTE;
        expect(await env.storedProfile(saved.id)).toEqual({
          ...saved,
          deletedAt: removedAt,
          updatedAt: removedAt,
        });
      });
      it("has no Owner Profile before onboarding", async () => {
        expect(await env.profiles.getOwner()).toBeNull();
      });

      it("reads back a saved Owner Profile", async () => {
        const saved = await env.profiles.saveOwner(owner);

        expect(saved).toMatchObject({
          ...owner,
          isOwner: true,
          deletedAt: null,
        });
        expect(saved.id).toMatch(UUID);
        expect(saved.createdAt).toBe(env.clock.now());
        expect(saved.updatedAt).toBe(saved.createdAt);
        expect(await env.profiles.getOwner()).toEqual(saved);
        expect(await env.profiles.get(saved.id)).toEqual(saved);
      });

      it("updates the same Owner Profile and bumps updatedAt", async () => {
        const first = await env.profiles.saveOwner(owner);
        env.clock.advance(MINUTE);

        const second = await env.profiles.saveOwner({ ...owner, weightKg: 60 });

        expect(second.id).toBe(first.id);
        expect(second.createdAt).toBe(first.createdAt);
        expect(second.updatedAt).toBe(first.updatedAt + MINUTE);
        expect(second.weightKg).toBe(60);
        expect(await env.profiles.getOwner()).toEqual(second);
      });

      it("returns null for an unknown id", async () => {
        expect(await env.profiles.get(crypto.randomUUID())).toBeNull();
      });

      it("hides a soft-deleted Profile", async () => {
        const saved = await env.profiles.saveOwner(owner);

        await env.profiles.remove(saved.id);

        expect(await env.profiles.get(saved.id)).toBeNull();
        expect(await env.profiles.getOwner()).toBeNull();
      });
    });

    describe("preferences", () => {
      it("follows the device language until one is chosen", async () => {
        expect(await env.preferences.get()).toEqual({ language: null });
      });

      it("reads back a chosen language", async () => {
        await env.preferences.update({ language: "es" });

        expect(await env.preferences.get()).toEqual({ language: "es" });
      });

      it("can go back to following the device", async () => {
        await env.preferences.update({ language: "ru" });
        await env.preferences.update({ language: null });

        expect(await env.preferences.get()).toEqual({ language: null });
      });
    });
  });
}

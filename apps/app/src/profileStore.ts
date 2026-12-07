import { create } from "zustand";
import type { Profile, ProfileData } from "@utp/data";
import { repositories } from "./repositories";

type ProfileState =
  | { status: "loading" }
  | { status: "missing" }
  | { status: "error" }
  | { status: "ready"; profile: Profile };

interface ProfileStore {
  state: ProfileState;
  load: () => Promise<void>;
  save: (data: ProfileData) => Promise<void>;
}

export const useProfileStore = create<ProfileStore>()((set) => ({
  state: { status: "loading" },

  load: async () => {
    try {
      const profile = await repositories.profiles.getOwner();
      set({
        state: profile ? { status: "ready", profile } : { status: "missing" },
      });
    } catch (error) {
      // Storage unavailable (blocked, private mode, quota): show it instead of a blank app.
      console.error(error);
      set({ state: { status: "error" } });
    }
  },

  save: async (data) => {
    const profile = await repositories.profiles.saveOwner(data);
    set({ state: { status: "ready", profile } });
  },
}));

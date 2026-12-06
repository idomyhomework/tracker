import { create } from "zustand";
import type { Profile, ProfileData } from "@utp/data";
import { repositories } from "./repositories";

type ProfileState =
  | { status: "loading" }
  | { status: "missing" }
  | { status: "ready"; profile: Profile };

interface ProfileStore {
  state: ProfileState;
  load: () => Promise<void>;
  save: (data: ProfileData) => Promise<void>;
}

export const useProfileStore = create<ProfileStore>()((set) => ({
  state: { status: "loading" },

  load: async () => {
    const profile = await repositories.profiles.getOwner();
    set({
      state: profile ? { status: "ready", profile } : { status: "missing" },
    });
  },

  save: async (data) => {
    const profile = await repositories.profiles.saveOwner(data);
    set({ state: { status: "ready", profile } });
  },
}));

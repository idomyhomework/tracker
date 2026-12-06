import type { BaseRecord } from "./records";

export type Sex = "male" | "female";

export type Goal = "lose" | "maintain" | "gain";

/** What the user enters in onboarding and edits in settings. */
export interface ProfileData {
  sex: Sex;
  /** Calendar date, "YYYY-MM-DD". */
  birthDate: string;
  heightCm: number;
  weightKg: number;
  goal: Goal;
}

export interface Profile extends BaseRecord, ProfileData {
  isOwner: boolean;
}

export interface ProfileRepository {
  /** The live Owner Profile, or null before onboarding. */
  getOwner(): Promise<Profile | null>;
  /** Creates the Owner Profile on first call, updates it afterwards. */
  saveOwner(data: ProfileData): Promise<Profile>;
  /** A live Profile by id, or null if missing or soft-deleted. */
  get(id: string): Promise<Profile | null>;
  /** Soft delete: the record stays stored with deletedAt set. */
  remove(id: string): Promise<void>;
}

import type { PreferencesRepository } from "./preferences";
import type { ProfileRepository } from "./profile";

export interface Repositories {
  profiles: ProfileRepository;
  preferences: PreferencesRepository;
}

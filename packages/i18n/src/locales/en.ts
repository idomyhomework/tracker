export const en = {
  profile: {
    sex: "Sex",
    sexes: { male: "Male", female: "Female" },
    birthDate: "Date of birth",
    heightCm: "Height, cm",
    weightKg: "Body weight, kg",
    goal: "Goal",
    goals: { lose: "Lose weight", maintain: "Maintain", gain: "Gain weight" },
  },
  onboarding: {
    title: "About you",
    intro: "Used to estimate calories. You can change it later in Settings.",
    submit: "Start",
  },
  nav: {
    gym: "Gym",
  },
  settings: {
    title: "Settings",
    language: "Language",
    profile: "Profile",
    save: "Save",
    saved: "Saved",
    back: "Back",
  },
  language: { en: "English", es: "Español", ru: "Русский" },
  storageError: {
    title: "Storage unavailable",
    body: "Your data couldn't be read on this device. Private browsing or full storage can cause this.",
    retry: "Try again",
  },
};

export type Translations = typeof en;

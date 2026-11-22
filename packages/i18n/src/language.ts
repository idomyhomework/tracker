export const languages = ["en", "es", "ru"] as const;
export type Language = (typeof languages)[number];

export function isLanguage(value: unknown): value is Language {
  return (
    typeof value === "string" &&
    (languages as readonly string[]).includes(value)
  );
}

export function detectLanguage(preferred: readonly string[]): Language {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLanguage(base)) return base;
  }
  return "en";
}

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources } from "@utp/i18n";
import { loadLanguage } from "./language";

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});

export async function initI18n(): Promise<void> {
  await i18n.use(initReactI18next).init({
    resources,
    lng: await loadLanguage(),
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
  document.documentElement.lang = i18n.language;
}

export default i18n;

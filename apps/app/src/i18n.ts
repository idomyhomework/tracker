import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources } from "@utp/i18n";

void i18n.use(initReactI18next).init({
  resources,
  lng: "en", // в 7b заменим на определение языка
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;

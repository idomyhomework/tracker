import { useTranslation } from "react-i18next";
import { languages, type Language } from "@utp/i18n";
import { Tabs } from "@utp/ui";
import { saveLanguage } from "./language";

export function LanguageSettings({ current }: { current: Language }) {
  const { t, i18n } = useTranslation();

  function choose(language: Language) {
    void saveLanguage(language);
    void i18n.changeLanguage(language);
  }

  return (
    <Tabs
      items={languages.map((language) => ({
        id: language,
        label: t(`language.${language}`),
      }))}
      activeId={current}
      onSelect={choose}
    />
  );
}

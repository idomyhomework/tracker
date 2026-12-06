import { useTranslation } from "react-i18next";
// import { Button } from "@utp/ui";
import { isLanguage, languages, type Language } from "@utp/i18n";
import { saveLanguage } from "./language";
import { Tabs } from "@utp/ui";

export function Settings() {
  const { t, i18n } = useTranslation();
  const current = isLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : "en";

  function choose(language: Language) {
    void saveLanguage(language);
    void i18n.changeLanguage(language);
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
        {t("settings.language")}
      </h2>
      <Tabs
        items={languages.map((language) => ({
          id: language,
          label: t(`language.${language}`),
        }))}
        activeId={current}
        onSelect={choose}
      />
    </section>
  );
}

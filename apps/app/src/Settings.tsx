import { useTranslation } from "react-i18next";
import { Button } from "@utp/ui";
import { languages, type Language } from "@utp/i18n";
import { saveLanguage } from "./language";

export function Settings() {
  const { t, i18n } = useTranslation();

  function choose(language: Language) {
    saveLanguage(language);
    void i18n.changeLanguage(language);
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
        {t("settings.language")}
      </h2>
      {languages.map((language) => (
        <Button
          key={language}
          variant={i18n.resolvedLanguage === language ? "primary" : "ghost"}
          onClick={() => choose(language)}
        >
          {t(`language.${language}`)}
        </Button>
      ))}
    </section>
  );
}

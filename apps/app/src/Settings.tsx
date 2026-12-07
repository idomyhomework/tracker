import { useState } from "react";
import { useTranslation } from "react-i18next";
import { isLanguage } from "@utp/i18n";
import { Button } from "@utp/ui";
import { LanguageSettings } from "./LanguageSettings";
import { ProfileSettings } from "./ProfileSettings";

type Page = "menu" | "language" | "profile";

const HEADING = "font-mono text-xs uppercase tracking-wider text-muted";

export function Settings() {
  const { t, i18n } = useTranslation();
  const [page, setPage] = useState<Page>("menu");
  const current = isLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : "en";

  if (page === "menu") {
    return (
      <div className="flex flex-col gap-3">
        <h2 className={HEADING}>{t("settings.title")}</h2>
        <ul className="flex flex-col divide-y divide-line">
          <MenuRow
            label={t("settings.language")}
            value={t(`language.${current}`)}
            onClick={() => setPage("language")}
          />
          <MenuRow
            label={t("settings.profile")}
            onClick={() => setPage("profile")}
          />
        </ul>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => setPage("menu")}>
          <span aria-hidden="true">‹ </span>
          {t("settings.back")}
        </Button>
        <h2 className={HEADING}>{t(`settings.${page}`)}</h2>
      </header>
      {page === "language" ? (
        <LanguageSettings current={current} />
      ) : (
        <ProfileSettings />
      )}
    </div>
  );
}

interface MenuRowProps {
  label: string;
  value?: string;
  onClick: () => void;
}

function MenuRow({ label, value, onClick }: MenuRowProps) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between py-4 text-left text-fore"
      >
        <span>{label}</span>
        <span className="flex gap-2 text-muted">
          {value}
          <span aria-hidden="true">›</span>
        </span>
      </button>
    </li>
  );
}

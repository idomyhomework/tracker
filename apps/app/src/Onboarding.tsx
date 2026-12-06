import { useTranslation } from "react-i18next";
import { ProfileForm } from "./ProfileForm";
import { useProfileStore } from "./profileStore";

export function Onboarding() {
  const { t } = useTranslation();
  const save = useProfileStore((store) => store.save);

  return (
    <div className="min-h-dvh pt-safe-top pl-safe-left pr-safe-right">
      <main className="flex flex-col gap-6 p-4">
        <header className="flex flex-col gap-2">
          <h1 className="font-display text-3xl uppercase text-acid">
            {t("onboarding.title")}
          </h1>
          <p className="text-muted">{t("onboarding.intro")}</p>
        </header>
        <ProfileForm submitLabel={t("onboarding.submit")} onSubmit={save} />
      </main>
    </div>
  );
}

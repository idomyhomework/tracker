import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { ProfileData } from "@utp/data";
import { Toast } from "@utp/ui";
import { ProfileForm } from "./ProfileForm";
import { useProfileStore } from "./profileStore";

const TOAST_MS = 2000;

export function ProfileSettings() {
  const { t } = useTranslation();
  const profileState = useProfileStore((store) => store.state);
  const save = useProfileStore((store) => store.save);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  async function saveProfile(data: ProfileData) {
    await save(data);
    setToast(t("settings.saved"));
  }

  if (profileState.status !== "ready") return null;

  return (
    <>
      <ProfileForm
        initial={profileState.profile}
        submitLabel={t("settings.save")}
        onSubmit={saveProfile}
      />
      <Toast message={toast} />
    </>
  );
}

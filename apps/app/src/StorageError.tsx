import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@utp/ui";
import { useProfileStore } from "./profileStore";

export function StorageError() {
  const { t } = useTranslation();
  const load = useProfileStore((store) => store.load);
  const [retrying, setRetrying] = useState(false);

  async function retry() {
    setRetrying(true);
    await load();
    setRetrying(false);
  }

  return (
    <div className="min-h-dvh pt-safe-top pl-safe-left pr-safe-right">
      <main className="flex flex-col gap-6 p-4">
        <header className="flex flex-col gap-2">
          <h1 className="font-display text-3xl uppercase text-acid">
            {t("storageError.title")}
          </h1>
          <p className="text-muted">{t("storageError.body")}</p>
        </header>
        <Button onClick={() => void retry()} disabled={retrying}>
          {t("storageError.retry")}
        </Button>
      </main>
    </div>
  );
}

import { useState } from "react";
import { BottomNav, Button, Sheet } from "@utp/ui";
import { modules, type ModuleId } from "./modules";
import { useTranslation } from "react-i18next";
import { Settings } from "./Settings";
import { Onboarding } from "./Onboarding";
import { useProfileStore } from "./profileStore";
import { StorageError } from "./StorageError";

function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("gym");
  const { t } = useTranslation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const active = modules.find((m) => m.id === activeModule);
  const profileStatus = useProfileStore((store) => store.state.status);
  if (profileStatus === "loading") return null;
  if (profileStatus === "error") return <StorageError />;
  if (profileStatus === "missing") return <Onboarding />;
  return (
    <div className="flex min-h-dvh flex-col pt-safe-top pl-safe-left pr-safe-right">
      <header className="flex justify-end p-4">
        <Button variant="ghost" onClick={() => setSettingsOpen(true)}>
          {t("settings.title")}
        </Button>
      </header>
      <main className="flex-1 p-4">
        <h1 className="font-display text-3xl uppercase text-acid">
          {active && t(active.labelKey)}
        </h1>
      </main>
      <Sheet open={settingsOpen} onClose={() => setSettingsOpen(false)}>
        {settingsOpen && <Settings />}
      </Sheet>
      <BottomNav
        items={modules.map((m) => ({ id: m.id, label: t(m.labelKey) }))}
        activeId={activeModule}
        onSelect={setActiveModule}
      />
    </div>
  );
}

export default App;

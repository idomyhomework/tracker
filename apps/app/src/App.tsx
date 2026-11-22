import { useState } from "react";
import { BottomNav, Button } from "@utp/ui";
import { modules, type ModuleId } from "./modules";
import { useTranslation } from "react-i18next";
import { Settings } from "./Settings";

function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("gym");
  const { t } = useTranslation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const active = modules.find((m) => m.id === activeModule);
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex justify-end p-4">
        <Button
          variant="ghost"
          onClick={() => setSettingsOpen((open) => !open)}
        >
          {t("settings.title")}
        </Button>
      </header>
      <main className="flex-1 p-4">
        {settingsOpen ? (
          <Settings />
        ) : (
          <h1 className="font-display text-3xl uppercase text-acid">
            {active && t(active.labelKey)}
          </h1>
        )}
      </main>
      <BottomNav
        items={modules.map((m) => ({ id: m.id, label: t(m.labelKey) }))}
        activeId={activeModule}
        onSelect={setActiveModule}
      />
    </div>
  );
}

export default App;

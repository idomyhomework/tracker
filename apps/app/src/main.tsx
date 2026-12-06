import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@utp/ui/fonts.css";
import "./index.css";
import App from "./App.tsx";
import { initI18n } from "./i18n";
import { useProfileStore } from "./profileStore";

void Promise.all([initI18n(), useProfileStore.getState().load()]).then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});

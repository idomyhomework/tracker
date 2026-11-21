import "i18next";
import type { Translations } from "@utp/i18n";

declare module "i18next" {
  interface CustomTypeOptions {
    resources: { translation: Translations };
  }
}

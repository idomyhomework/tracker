export const modules = [{ id: "gym", labelKey: "nav.gym" }] as const;

export type ModuleId = (typeof modules)[number]["id"];

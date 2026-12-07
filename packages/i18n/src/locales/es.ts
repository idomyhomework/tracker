import type { Translations } from "./en";

export const es: Translations = {
  profile: {
    sex: "Sexo",
    sexes: { male: "Hombre", female: "Mujer" },
    birthDate: "Fecha de nacimiento",
    heightCm: "Altura, cm",
    weightKg: "Peso corporal, kg",
    goal: "Objetivo",
    goals: { lose: "Perder peso", maintain: "Mantener", gain: "Ganar peso" },
  },
  onboarding: {
    title: "Sobre ti",
    intro: "Lo usamos para estimar las calorías. Puedes cambiarlo en Ajustes.",
    submit: "Empezar",
  },
  nav: {
    gym: "Gimnasio",
  },
  settings: {
    title: "Ajustes",
    language: "Idioma",
    profile: "Perfil",
    save: "Guardar",
    saved: "Guardado",
    back: "Atrás",
  },
  language: { en: "English", es: "Español", ru: "Русский" },
  storageError: {
    title: "Almacenamiento no disponible",
    body: "No se han podido leer tus datos en este dispositivo. Puede deberse a la navegación privada o a que el almacenamiento está lleno.",
    retry: "Reintentar",
  },
};

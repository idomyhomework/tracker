import type { Translations } from "./en";

export const ru: Translations = {
  profile: {
    sex: "Пол",
    sexes: { male: "Мужской", female: "Женский" },
    birthDate: "Дата рождения",
    heightCm: "Рост, см",
    weightKg: "Вес тела, кг",
    goal: "Цель",
    goals: {
      lose: "Похудеть",
      maintain: "Поддерживать вес",
      gain: "Набрать вес",
    },
  },
  onboarding: {
    title: "О вас",
    intro: "Нужно для расчёта калорий. Изменить можно в настройках.",
    submit: "Начать",
  },
  nav: {
    gym: "Зал",
  },
  settings: { title: "Настройки", language: "Язык" },
  language: { en: "English", es: "Español", ru: "Русский" },
};

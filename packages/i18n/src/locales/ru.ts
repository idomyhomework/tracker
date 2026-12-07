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
  settings: {
    title: "Настройки",
    language: "Язык",
    profile: "Профиль",
    save: "Сохранить",
    saved: "Сохранено",
    back: "Назад",
  },
  language: { en: "English", es: "Español", ru: "Русский" },
  storageError: {
    title: "Хранилище недоступно",
    body: "Не удалось прочитать данные на этом устройстве. Причиной может быть приватный режим или заполненное хранилище.",
    retry: "Повторить",
  },
};

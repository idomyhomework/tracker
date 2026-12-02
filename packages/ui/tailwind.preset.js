/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        surface: "#0a0a0c",
        surface2: "#121216",
        card: "#16161c",
        card2: "#1c1c24",
        line: "#2a2a35",
        fore: "#e8e8ee",
        muted: "#8b8b9a",
        acid: "#d4ff3f",
        acid2: "#b8e832",
        crimson: "#ff2e74",
        "blue-acc": "#3fa9ff",
        "orange-acc": "#ff5722",
        "purple-acc": "#9d6bff",
      },
      fontFamily: {
        sans: ["'Manrope Variable'", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "monospace"],
        display: ["'Oswald Variable'", "sans-serif"],
      },
      spacing: {
        "safe-top": "env(safe-area-inset-top)",
        "safe-bottom": "env(safe-area-inset-bottom)",
        "safe-left": "env(safe-area-inset-left)",
        "safe-right": "env(safe-area-inset-right)",
      },
      borderRadius: {
        chip: "0.5rem",
        control: "0.75rem",
        card: "1rem",
      },
    },
  },
};

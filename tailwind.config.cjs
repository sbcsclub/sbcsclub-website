/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0b0b0c",
          2: "#151515",
          3: "#222222",
        },
        gold: {
          DEFAULT: "#fcc001",
          deep: "#d9a400",
        },
        paper: {
          DEFAULT: "#f5efe1",
          2: "#ebe3cf",
        },
        mutedDark: "#bdb6a6",
        mutedLight: "#5a5344",
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Arial Narrow", "system-ui", "sans-serif"],
        sans: ["Barlow", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: {
        site: "78rem",
      },
      // Extra steps for color/opacity modifiers like text-ink/85 (not in Tailwind 3.1's default scale)
      opacity: {
        15: "0.15",
        35: "0.35",
        45: "0.45",
        65: "0.65",
        85: "0.85",
      },
    },
  },
  plugins: [],
};

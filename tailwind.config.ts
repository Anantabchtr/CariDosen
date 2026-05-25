import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F9FC",
        card: "#FFFFFF",
        border: "#E5E7EB",
        primary: {
          DEFAULT: "#273984",
          royal: "#2F4BB8",
          sky: "#6EACDA"
        },
        accent: {
          gold: "#F6C343",
          green: "#3BAA5D"
        },
        surface: {
          blue: "#EEF4FF",
          gold: "#FFF7E0",
          green: "#EAF8EF"
        },
        status: {
          success: "#16A34A",
          warning: "#F59E0B",
          danger: "#DC2626",
          info: "#2563EB"
        }
      },
      fontFamily: {
        sans: ["Inter", "Geist", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 14px 40px rgba(17, 24, 39, 0.08)",
        lift: "0 20px 45px rgba(39, 57, 132, 0.12)"
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;

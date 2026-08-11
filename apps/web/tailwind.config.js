/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,tsx,mdx}",
    "./features/**/*.{js,ts,tsx,mdx}",
    "./components/**/*.{js,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#10B981", // Emerald 500
          dark: "#059669", // Emerald 600
          light: "#34D399", // Emerald 400
        },
        secondary: {
          DEFAULT: "#818CF8", // Indigo 400 - visible on dark surfaces
          dark: "#6366F1", // Indigo 500
          light: "#A5B4FC", // Indigo 300
        },
        dark: {
          DEFAULT: "#121212",
          soft: "#1E1E1E",
          lighter: "#2A2A2A",
        },
        accent: "#FACC15", // Yellow 400
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-4px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(4px)' },
        }
      },
      animation: {
        shake: 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both',
      }
    },
  },
  plugins: [],
};

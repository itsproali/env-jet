/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{tsx,html}"],
  darkMode: "media",
  theme: {
    fontFamily: {
      sans: ["Inter", "sans-serif"]
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF8C42"
        },
        secondary: {
          DEFAULT: "#1E293B"
        }
      }
    }
  }
}

/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        krona: ["KronaOne-Regular"],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      colors: {
        /* Zinc palette (base) - dark mode by default */
        zinc: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#09090b',
        },
        /* Accent: purple/blue #6B2FA0 family */
        accent: {
          DEFAULT: '#6B2FA0',
          hover: '#5a2688',
          active: '#4c1e70',
          light: 'rgba(107, 47, 160, 0.1)',
          lighter: 'rgba(107, 47, 160, 0.05)',
          /* Accent usado como texto no tema escuro: mesma matiz, tom mais claro. */
          text: '#B08BD9',
          /* Texto sobre fundo accent: branco nos dois temas. */
          on: '#ffffff',
        },
        /* Semantic tokens — espelham as CSS vars do Web (resources/css/app.css) */
        neutral: {
          body: '#09090b',
          surface: '#101013',
          card: '#18181b',
          header: '#0c0c0f',
          input: '#18181b',
          overlay: 'rgba(0, 0, 0, 0.8)',
          textPrimary: '#fafafa',
          textSecondary: '#e4e4e7',
          textMuted: '#a1a1aa',
          textInverse: '#09090b',
          textOnAccent: '#ffffff',
          accentText: '#B08BD9',
          border: '#27272a',
          borderFocus: '#6B2FA0',
          bgAccent: '#6B2FA0',
          bgAccentHover: '#5a2688',
          bgAccentLight: 'rgba(107, 47, 160, 0.1)',
        },
      },
    },
  },
  plugins: [],
};

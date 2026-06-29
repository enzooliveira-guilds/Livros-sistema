/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        theme: {
          primary: 'var(--theme-primary)',
          'primary-hover': 'var(--theme-primary-hover)',
          bg: 'var(--theme-bg)',
          card: 'var(--theme-card)',
          text: 'var(--theme-text)',
          muted: 'var(--theme-text-muted)',
          border: 'var(--theme-border)',
          input: 'var(--theme-input)',
          modal: 'var(--theme-modal)',
        },
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          500: '#a855f7',
          600: '#9333ea',
          900: '#581c87',
        }
      },
      fontFamily: {
        sans: ['var(--theme-font)', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark-background': '#0F172A',
        'dark-card': '#1E293B',
        'dark-border': '#334155',
        'dark-text': '#E2E8F0',
        'light-background': '#F8FAFC',
        'light-card': '#FFFFFF',
        'light-border': '#E2E8F0',
        'light-text': '#0F172A',
      }
    },
  },
  plugins: [],
};
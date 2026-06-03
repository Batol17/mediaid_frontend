/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        tajawal: ['Tajawal', 'sans-serif'],
      },
      colors: {
        'primary-blue': '#2563EB',
        'sidebar-bg': '#FFFFFF',
        'main-bg': '#F8FAFC',
        'sidebar-active': '#003366',
        'blue-start': '#0066CC',
        'blue-end': '#045CB3',
        'amber-start': '#E67E22',
        'amber-end': '#D35400',
        'green-start': '#27AE60',
        'green-end': '#229954',
        'red-alert': '#8F0404',
      },
    },
  },
  plugins: [],
}

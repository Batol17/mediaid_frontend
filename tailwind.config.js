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
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        energy: {
          0: '#f3f4f6',
          1: '#d1fae5',
          2: '#a7f3d0',
          3: '#6ee7b7',
          4: '#34d399',
          5: '#10b981'
        }
      }
    },
  },
  plugins: [],
};

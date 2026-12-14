/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#123B5D',
          900: '#0B253C',
          800: '#123B5D',
          700: '#194B74',
        },
        medical: {
          DEFAULT: '#246B91',
          600: '#1D5979',
          500: '#246B91',
          400: '#3584AE',
        },
        teal: {
          DEFAULT: '#35B6A4',
          600: '#299B8B',
          500: '#35B6A4',
          400: '#53C7B7',
          100: '#E2F6F3',
        },
        cloud: '#F4F8FB',
        bluegrey: '#E9F1F6',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Inter"',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(18, 59, 93, 0.06), 0 2px 6px -1px rgba(18, 59, 93, 0.04)',
        card: '0 8px 30px -4px rgba(18, 59, 93, 0.08), 0 2px 8px -2px rgba(18, 59, 93, 0.03)',
        elevated: '0 16px 40px -8px rgba(18, 59, 93, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.375rem',
      },
    },
  },
  plugins: [],
};

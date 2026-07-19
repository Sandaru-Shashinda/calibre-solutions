/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Charcoal — primary brand color, sampled from the Calibre logo's dark arch (#434141)
        navy: {
          DEFAULT: '#434141',
          50: '#F4F3F3',
          100: '#E5E4E3',
          200: '#C9C6C5',
          300: '#A6A2A1',
          400: '#7C7877',
          500: '#5C5958',
          600: '#4A4746',
          700: '#434141',
          800: '#363433',
          900: '#252323',
          950: '#161414',
        },
        // Teal — primary accent, sampled from the logo's teal arch (#3C928B)
        gold: {
          DEFAULT: '#3C928B',
          50: '#EBF6F5',
          100: '#D2ECE9',
          200: '#A5D9D3',
          300: '#78C5BC',
          400: '#57ACA3',
          500: '#3C928B',
          600: '#30756F',
          700: '#265C57',
          800: '#1C443F',
          900: '#122B29',
        },
        // Purple — secondary accent, sampled from the logo's purple arch (#8B5691)
        plum: {
          DEFAULT: '#8B5691',
          50: '#F5EFF6',
          100: '#E8D9EA',
          200: '#D1B3D5',
          300: '#B78CBE',
          400: '#A171A9',
          500: '#8B5691',
          600: '#704574',
          700: '#553458',
          800: '#3C243D',
          900: '#241522',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px 0 rgb(67 65 65 / 0.08), 0 1px 2px 0 rgb(67 65 65 / 0.05)',
        card: '0 4px 16px 0 rgb(67 65 65 / 0.10), 0 2px 4px 0 rgb(67 65 65 / 0.05)',
        lifted: '0 20px 40px -12px rgb(67 65 65 / 0.22)',
        glow: '0 0 0 1px rgb(60 146 139 / 0.18), 0 8px 24px -4px rgb(60 146 139 / 0.3)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.04) 1px, transparent 1px)',
      },
      maxWidth: {
        '8xl': '90rem',
      },
    },
  },
  plugins: [],
}

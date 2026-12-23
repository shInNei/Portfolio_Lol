/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Be Vietnam Pro"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        rift: {
          950: '#04070D',
          900: '#09111E',
          800: '#101D33',
          700: '#1A2D4D',
        },
        hextech: {
          gold: '#C8AA6E',
          bright: '#F0E6D2',
          dim: '#785A28',
          cyan: '#0AC8B9',
          blue: '#0397AB',
        },
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

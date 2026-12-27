/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#090B10',
          secondary: '#11151D',
          card: '#181E28',
        },
        metal: '#AAB4C2',
        electric: '#398BFF',
        ice: '#A9DCFF',
        ink: {
          primary: '#F5F7FA',
          secondary: '#A3ADBA',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        tech: ['"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 20px 60px -20px rgba(0, 0, 0, 0.7), inset 0 1px 0 0 rgba(169, 220, 255, 0.08)',
        blueGlow: '0 0 40px -10px rgba(57, 139, 255, 0.35)',
        blueSubtle: '0 10px 30px -12px rgba(57, 139, 255, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

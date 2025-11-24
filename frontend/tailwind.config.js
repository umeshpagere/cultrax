/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#050914',
        aurora: '#102042',
        sapphire: '#1c2f5c',
        gold: '#f0c674',
        'gold-strong': '#f6d98f',
        mist: '#b0c7ff',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 25px 45px rgba(0,0,0,0.35)',
        glow: '0 0 30px rgba(240,198,116,0.45)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(240,198,116,0.2), transparent 55%)',
      },
    },
  },
  plugins: [],
};

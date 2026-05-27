import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      boxShadow: {
        premium: '0 20px 60px rgba(15, 23, 42, 0.28)',
      },
    },
  },
  plugins: [],
};

export default config;

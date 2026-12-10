/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Mix A (teal dominante + âmbar de apoio): ver README · "Identidade visual"
        ink: '#0A1413',
        panel: '#12201E',
        edge: '#223632',
        accent: '#43C6A5',
        brandamber: '#F0A92E',
        codeblue: '#8FB8E8',
        // Cinzas com leve tinta verde-azulada (substituem o slate frio)
        slate: {
          50: '#F4F8F6',
          100: '#E9F1EE',
          200: '#D8E4DE',
          300: '#C2D2CB',
          400: '#93ABA2',
          500: '#7E968C',
          600: '#5F7A70',
          700: '#465E56',
          800: '#223632',
          900: '#12201E',
          950: '#0A1413'
        },
        // Hovers: 300 = verde-água claro (links), 400 = âmbar claro (botões CTA âmbar)
        sky: {
          300: '#7ADCD0',
          400: '#F5BE5C'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-system', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'monospace']
      }
    }
  },
  plugins: []
};

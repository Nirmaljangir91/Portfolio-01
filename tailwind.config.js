/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        onyx: 'var(--color-onyx)',
        surface: 'var(--color-surface)',
        dust: 'var(--color-dust)',
        ash: 'var(--color-ash)',
        accent: {
          DEFAULT: 'var(--color-accent)',
          hover: 'var(--color-accent-hover)',
        },
        border: {
          subtle: 'var(--color-border-subtle)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 20px 50px -24px rgba(0, 0, 0, 0.75)',
        accent: '0 0 0 1px rgba(162, 44, 41, 0.45), 0 16px 40px -20px rgba(162, 44, 41, 0.25)',
      },
    },
  },
  plugins: [],
};

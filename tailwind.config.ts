import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ground: 'var(--color-ground)',
        surface: 'var(--color-surface)',
        line: 'var(--color-line)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        faint: 'var(--color-faint)',
        crimson: 'var(--color-crimson)',
        'crimson-hover': 'var(--color-crimson-hover)',
        'crimson-text': 'var(--color-crimson-text)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-body)', 'sans-serif'],
      },
      maxWidth: { page: '76rem', prose: '42rem' },
    },
  },
  plugins: [],
}

export default config

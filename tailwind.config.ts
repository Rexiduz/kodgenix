import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

/**
 * Design tokens (mobile-app-ui-design skill):
 * - 60/30/10: `ground`/`surface` neutrals, `ink` text, `accent` violet for the 10 %.
 *   `line-brand` (LINE green) is reserved for the LINE call to action.
 * - Text hierarchy by opacity: ink 100 % headings, secondary 72 %, tertiary 56 %.
 * - Four type sizes (caption, body, title, display; the `-lg` steps are the same
 *   roles at md+), two weights (400, 600). Spacing stays on the 8-pt grid.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ground: '#0B0A14',
        surface: { DEFAULT: '#13111F', 2: '#1B1830' },
        hairline: 'rgba(255, 255, 255, 0.08)',
        ink: {
          DEFAULT: '#FFFFFF',
          secondary: 'rgba(255, 255, 255, 0.72)',
          tertiary: 'rgba(255, 255, 255, 0.56)'
        },
        accent: '#8B6CFF',
        'line-brand': '#06C755'
      },
      fontFamily: {
        sans: ['var(--font-anuphan)', ...defaultTheme.fontFamily.sans]
      },
      fontSize: {
        caption: ['14px', { lineHeight: '24px' }],
        body: ['16px', { lineHeight: '28px' }],
        title: ['24px', { lineHeight: '36px' }],
        'title-lg': ['32px', { lineHeight: '44px' }],
        display: ['40px', { lineHeight: '52px' }],
        'display-lg': ['56px', { lineHeight: '72px' }]
      },
      boxShadow: {
        card: '0 8px 32px rgba(76, 48, 180, 0.12)',
        line: 'inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 8px 24px rgba(6, 199, 85, 0.24)'
      },
      maxWidth: {
        page: '1120px',
        text: '600px'
      }
    }
  },
  plugins: []
}
export default config

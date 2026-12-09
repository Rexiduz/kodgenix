import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

/**
 * Visual system from the landing-page-design skill (Part B):
 * - Dark backgrounds only from its palette: #000000, #181818, #1F1F1F, #272727.
 *   Flat, never gradients. Violet stays as the brand accent for text and icons.
 * - Font sizes come from Tailwind's default scale through the named text
 *   styles in globals.css (heading-1 … caption-5); no custom sizes here.
 * - Spacing uses only 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px.
 * - Every transition uses the base curve; hover colour shifts default to 300 ms.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ground: '#000000',
        surface: { DEFAULT: '#181818', 2: '#1F1F1F', 3: '#272727' },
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
        // Manrope for Latin; it has no Thai glyphs, so Thai falls through to Anuphan.
        sans: ['var(--font-manrope)', 'var(--font-anuphan)', ...defaultTheme.fontFamily.sans]
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
        base: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      transitionDuration: {
        DEFAULT: '300ms'
      },
      maxWidth: {
        page: '1120px',
        hero: '680px',
        text: '600px'
      }
    }
  },
  plugins: []
}
export default config

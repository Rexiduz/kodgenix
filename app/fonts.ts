import { Anuphan, Manrope } from 'next/font/google'

// The site's typeface (landing-page-design allows Geist, Manrope or Poppins).
export const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap'
})

// None of the allowed typefaces has Thai glyphs; Anuphan supplies only those.
export const anuphan = Anuphan({
  subsets: ['thai'],
  variable: '--font-anuphan',
  display: 'swap'
})

export const fontVariables = `${manrope.variable} ${anuphan.variable}`

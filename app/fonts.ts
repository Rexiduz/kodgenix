import { Anuphan } from 'next/font/google'

// One family for Thai and Latin text (variable font: weights 400 and 600 are used).
export const anuphan = Anuphan({
  subsets: ['thai', 'latin'],
  variable: '--font-anuphan',
  display: 'swap'
})

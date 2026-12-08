import React from 'react'
import TaglineWords, { type TaglineLine, type TaglinePhrase } from './TaglineWords'
import { dictionaries, type Locale } from '@/constants/i18n'

/**
 * Splits each phrase into words on the server. Thai has no spaces between
 * words, so Intl.Segmenter finds the word boundaries for both languages.
 */
function splitWords(phrase: string, locale: Locale): TaglinePhrase {
  const segmenter = new Intl.Segmenter(locale, { granularity: 'word' })
  const parts: TaglinePhrase = []
  for (const { segment, isWordLike } of Array.from(segmenter.segment(phrase))) {
    const previous = parts[parts.length - 1]
    if (segment.trim() === '') parts.push({ text: segment, word: false })
    // Punctuation rides on the word before it, so it lights up with it.
    else if (!isWordLike && previous?.word) previous.text += segment
    else parts.push({ text: segment, word: true })
  }
  return parts
}

/** The tagline reveal section (landing-page-design B11). */
export default function Tagline({ locale }: { locale: Locale }) {
  const lines: TaglineLine[] = dictionaries[locale].tagline.lines.map((line) =>
    line.split('|').map((phrase) => splitWords(phrase, locale))
  )

  return (
    // Clips the glow sideways so it never widens the page on phones
    <section className="overflow-x-clip px-4 py-24 md:px-8">
      <TaglineWords lines={lines} />
    </section>
  )
}

'use client'

import React, { useEffect, useRef } from 'react'

export type TaglinePhrase = { text: string; word: boolean }[]
/** A line of phrases; a line only wraps between its phrases. */
export type TaglineLine = TaglinePhrase[]

/**
 * Each word starts at 30 % opacity and turns fully white, one at a time in
 * reading order, as the block moves up through the viewport. One passive
 * scroll listener, throttled through requestAnimationFrame (B7, B11).
 * Under reduced motion globals.css shows every word at full colour.
 */
export default function TaglineWords({ lines }: { lines: TaglineLine[] }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const block = ref.current
    if (!block || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const words = Array.from(block.querySelectorAll<HTMLElement>('[data-word]'))
    let lit = 0
    let frame = 0

    const update = () => {
      frame = 0
      const { top, height } = block.getBoundingClientRect()
      const viewport = window.innerHeight
      // 0 when the block's top reaches 85 % of the viewport, 1 once its
      // bottom passes 45 %: every word has lit by then.
      const start = viewport * 0.85
      const distance = height + viewport * 0.4
      const progress = Math.min(Math.max((start - top) / distance, 0), 1)
      const target = Math.round(progress * words.length)
      // Light words only forwards: the reveal plays once.
      for (; lit < target; lit++) words[lit].setAttribute('data-on', '')
      block.style.setProperty('--lit', String(lit / words.length))
      if (lit === words.length) stop()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const stop = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      stop()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <p
      ref={ref}
      className="tagline-glow heading-3 mx-auto max-w-hero text-center text-ink [text-wrap:balance] md:heading-2"
    >
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {lineIndex > 0 && ' '}
          {line.map((phrase, phraseIndex) =>
            line.length > 1 ? (
              <span key={phraseIndex} className="inline-block">
                <Words parts={phrase} />
              </span>
            ) : (
              <Words key={phraseIndex} parts={phrase} />
            )
          )}
        </span>
      ))}
    </p>
  )
}

function Words({ parts }: { parts: TaglinePhrase }) {
  return (
    <>
      {parts.map((part, index) =>
        part.word ? (
          <span key={index} data-word="">
            {part.text}
          </span>
        ) : (
          <React.Fragment key={index}>{part.text}</React.Fragment>
        )
      )}
    </>
  )
}

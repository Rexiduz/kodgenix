'use client'

import { useEffect } from 'react'

/**
 * Scroll reveals (landing-page-design B7): every [data-reveal="hidden"]
 * block rises 32 px and fades in the first time it enters the viewport,
 * then is left alone. The hidden state only applies once the inline script
 * in the layout has added html.js, so the page reads fine without scripts.
 */
export default function RevealObserver() {
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>('[data-reveal="hidden"]')
    if (!('IntersectionObserver' in window)) {
      blocks.forEach((block) => (block.dataset.reveal = 'shown'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          ;(entry.target as HTMLElement).dataset.reveal = 'shown'
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    blocks.forEach((block) => observer.observe(block))
    return () => observer.disconnect()
  }, [])

  return null
}

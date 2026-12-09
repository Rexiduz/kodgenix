'use client'

import { useEffect } from 'react'

/**
 * Feeds the pointer position to the [data-spotlight] card under it, so its
 * edge and glow follow the cursor. One passive listener, at most one update
 * per frame, and only on devices with a real hover pointer.
 */
export default function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let frame = 0
    let last: PointerEvent | null = null

    const update = () => {
      frame = 0
      const card = (last?.target as Element | null)?.closest<HTMLElement>('[data-spotlight]')
      if (!card || !last) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--x', `${last.clientX - box.left}px`)
      card.style.setProperty('--y', `${last.clientY - box.top}px`)
    }
    const onMove = (event: PointerEvent) => {
      last = event
      if (!frame) frame = requestAnimationFrame(update)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return null
}

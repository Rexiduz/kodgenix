'use client'

import React, { useEffect, useState } from 'react'
import { LineButton } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'
import clsx from '@/utils/clsx'

/** Watched elements: while either is on screen the same button is already visible. */
const HIDE_WHILE_VISIBLE = ['hero-cta', 'contact']

/**
 * Keeps the primary action in the thumb zone on phones, but only once the
 * hero button has scrolled away and before the closing call to action.
 */
export default function MobileCtaBar({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const targets = HIDE_WHILE_VISIBLE.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    )
    // Pages without these anchors (the 404) have their own way forward.
    if (targets.length === 0) return

    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) =>
        entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)
      )
      const heroCta = document.getElementById('hero-cta')
      const pastHero = heroCta ? heroCta.getBoundingClientRect().bottom < 0 : true
      setShow(visible.size === 0 && pastHero)
    })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!show}
      className={clsx(
        'fixed inset-x-4 bottom-4 z-30 rounded-full border border-hairline bg-surface/70 p-2 backdrop-blur-xl transition-[opacity,transform,visibility] duration-500 md:hidden',
        show ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-6 opacity-0'
      )}
    >
      <LineButton block>{dictionaries[locale].cta.primary}</LineButton>
    </div>
  )
}

import React from 'react'
import Link from 'next/link'
import { FaLine } from 'react-icons/fa'
import { LINE_URL } from '@/constants/site'
import clsx from '@/utils/clsx'

/*
 * Buttons follow landing-page-design B2/B9: 8 px by 12 px padding, Button-md
 * text (Button-sm in the header), a hover shift, a pressed scale and the
 * global focus ring from globals.css.
 */
const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 transition active:scale-[0.98]'

/** The page's one primary action: open the LINE chat. */
export function LineButton({
  children,
  className,
  size = 'md',
  block = false,
  shine = false,
  id
}: {
  children: React.ReactNode
  className?: string
  size?: 'md' | 'sm'
  block?: boolean
  /** A light sweep every few seconds, for the main calls to action */
  shine?: boolean
  id?: string
}) {
  return (
    <a
      id={id}
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        buttonBase,
        size === 'md' ? 'button-md' : 'button-sm',
        'bg-line-brand text-ground hover:brightness-110',
        block && 'w-full',
        shine && 'shine',
        className
      )}
    >
      {/* LINE's own mark: a brand logo, not an interface icon */}
      <FaLine className="h-5 w-5" aria-hidden />
      {children}
    </a>
  )
}

/** Secondary action for internal navigation. */
export function SecondaryButton({
  href,
  children,
  className
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={clsx(
        buttonBase,
        'button-md border border-hairline bg-surface-3 text-ink hover:bg-surface-2',
        className
      )}
    >
      {children}
    </Link>
  )
}

/**
 * A page section. Its content rises into place the first time it scrolls into
 * view (see RevealObserver); pass reveal={false} for content above the fold.
 */
export function Section({
  id,
  children,
  className,
  labelledBy,
  reveal = true
}: {
  id?: string
  children: React.ReactNode
  className?: string
  labelledBy?: string
  reveal?: boolean
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={clsx('px-4 py-16 md:px-8 md:py-24', className)}
    >
      <div className="mx-auto max-w-page" data-reveal={reveal ? 'hidden' : undefined}>
        {children}
      </div>
    </section>
  )
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  className
}: {
  id?: string
  eyebrow: string
  /** One string, or one entry per line when the natural break matters. */
  title: string | string[]
  intro?: string
  className?: string
}) {
  return (
    <header className={clsx('max-w-text', className)}>
      <p className="caption-3 text-accent">{eyebrow}</p>
      <h2 id={id} className="heading-4 mt-3 text-ink md:heading-3">
        {Array.isArray(title)
          ? title.map((line, index) => (
              <span key={line} className="block">
                {index > 0 && ' '}
                {line}
              </span>
            ))
          : title}
      </h2>
      {intro && <p className="body-3 mt-4 text-ink-secondary">{intro}</p>}
    </header>
  )
}

/**
 * Props for an item that rises in after the ones before it once its section
 * is revealed (data-stagger, delay from --i in globals.css).
 */
export function stagger(index: number) {
  return { 'data-stagger': '', style: { '--i': index } as React.CSSProperties }
}

/** Square icon tile used at the top of cards. */
export function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-3 text-accent">
      {children}
    </span>
  )
}

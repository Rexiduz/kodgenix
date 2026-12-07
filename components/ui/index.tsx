import React from 'react'
import { FaLine } from 'react-icons/fa'
import { LINE_URL } from '@/constants/site'
import clsx from '@/utils/clsx'

/** The page's one primary action: open the LINE chat. Tap target ≥ 48 px. */
export function LineButton({
  children,
  className,
  block = false
}: {
  children: React.ReactNode
  className?: string
  block?: boolean
}) {
  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6',
        'bg-line-brand text-body font-semibold text-ground shadow-line',
        'transition hover:brightness-110 active:scale-[0.98]',
        block && 'w-full',
        className
      )}
    >
      <FaLine className="h-6 w-6" aria-hidden />
      {children}
    </a>
  )
}

/** Secondary action: accent at 5 % with a faint accent border. */
export function GhostButton({
  href,
  children,
  className
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      className={clsx(
        'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6',
        'border border-accent/20 bg-accent/5 text-body font-semibold text-ink',
        'transition hover:bg-accent/10 active:scale-[0.98]',
        className
      )}
    >
      {children}
    </a>
  )
}

export function Section({
  id,
  children,
  className
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={clsx('px-4 py-20 md:px-8 md:py-24', className)}>
      <div className="mx-auto max-w-page">{children}</div>
    </section>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  center = false
}: {
  eyebrow: string
  title: string
  intro?: string
  center?: boolean
}) {
  return (
    <header className={clsx('mb-12 max-w-text', center && 'mx-auto text-center')}>
      <p className="text-caption font-semibold text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-title font-semibold text-ink md:text-title-lg">
        {title}
      </h2>
      {intro && <p className="mt-4 text-body text-ink-secondary">{intro}</p>}
    </header>
  )
}

export function Card({
  children,
  className,
  as: Tag = 'div'
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'article' | 'li' | 'figure'
}) {
  return (
    <Tag
      className={clsx(
        'rounded-3xl border border-hairline bg-surface p-6 md:p-8',
        className
      )}
    >
      {children}
    </Tag>
  )
}

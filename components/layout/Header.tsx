'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import LogoSVG from '@/components/ui/LogoSVG'
import { LineButton } from '@/components/ui'
import LanguageSwitch from './LanguageSwitch'
import { dictionaries, localePath, sectionHref, type Locale } from '@/constants/i18n'
import clsx from '@/utils/clsx'

const MENU_ID = 'mobile-menu'

/**
 * Floating navigation (landing-page-design B7): a compact translucent bar
 * off the top edge, sized to its content; below lg a toggle opens a full
 * height panel whose links arrive one after another.
 */
export default function Header({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].nav
  const [open, setOpen] = useState(false)
  const active = useActiveSection(t.links.map((link) => link.id))

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    const close = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', close)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', close)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="flex items-center gap-2 rounded-full border border-hairline bg-surface/70 p-2 backdrop-blur-xl">
          <Link
            href={localePath[locale]}
            aria-label={t.home}
            className="rounded-full px-3 py-2 text-ink"
            onClick={() => setOpen(false)}
          >
            <LogoSVG width={96} height={16} />
          </Link>

          <nav aria-label={t.label} className="hidden lg:block">
            <ul className="flex items-center">
              {t.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={sectionHref(locale, link.id)}
                    aria-current={active === link.id ? 'true' : undefined}
                    className={clsx(
                      'title-4 block rounded-full px-3 py-2 transition',
                      active === link.id
                        ? 'bg-surface-3 text-ink'
                        : 'text-ink-secondary hover:text-ink'
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitch locale={locale} label={t.languageLabel} />
          <LineButton size="sm" className="hidden md:inline-flex">
            {t.cta}
          </LineButton>
          <MenuToggle
            open={open}
            label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen((value) => !value)}
          />
        </div>
      </header>

      <div
        id={MENU_ID}
        aria-hidden={!open}
        className={clsx(
          // visibility flips after the fade so closed links leave the tab order
          'fixed inset-0 z-40 bg-ground/90 backdrop-blur-2xl transition-[opacity,visibility] duration-500 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0'
        )}
      >
        <nav aria-label={t.label} className="flex h-full flex-col px-6 pb-12 pt-24">
          <ul className="flex flex-col gap-2">
            {t.links.map((link, index) => (
              <li
                key={link.id}
                className={clsx(
                  'transition duration-500',
                  open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                )}
                // 60 ms between links, the whole sequence capped at 400 ms
                style={{ transitionDelay: open ? `${Math.min(index * 60, 400)}ms` : '0ms' }}
              >
                <a
                  href={sectionHref(locale, link.id)}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={clsx(
                    'heading-5 block rounded-2xl px-3 py-3 transition',
                    active === link.id ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div
            className={clsx(
              'mt-auto transition duration-500',
              open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            )}
            style={{ transitionDelay: open ? '300ms' : '0ms' }}
          >
            <LineButton block>{dictionaries[locale].cta.primary}</LineButton>
          </div>
        </nav>
      </div>
    </>
  )
}

/** Two drawn lines that turn into an X with the base curve. */
function MenuToggle({
  open,
  label,
  onClick
}: {
  open: boolean
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={open}
      aria-controls={MENU_ID}
      onClick={onClick}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-3 text-ink transition hover:bg-surface-2 active:scale-[0.98] lg:hidden"
    >
      <span
        aria-hidden
        className={clsx(
          'absolute h-0.5 w-4 rounded-full bg-current transition duration-500',
          open ? 'rotate-45' : '-translate-y-1'
        )}
      />
      <span
        aria-hidden
        className={clsx(
          'absolute h-0.5 w-4 rounded-full bg-current transition duration-500',
          open ? '-rotate-45' : 'translate-y-1'
        )}
      />
    </button>
  )
}

/** The id of the section crossing the middle of the viewport, for B9's current item. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(',')

  useEffect(() => {
    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id)
        )
        setActive(sections.find((section) => visible.has(section.id))?.id ?? null)
      },
      { rootMargin: '-50% 0px -50% 0px' }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [key])

  return active
}

import React from 'react'
import LogoSVG from '@/components/ui/LogoSVG'
import { LineButton } from '@/components/ui'
import { dictionaries, localePath, type Locale } from '@/constants/i18n'

export default function Header({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].nav
  const otherLocale: Locale = locale === 'th' ? 'en' : 'th'

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-ground/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-4 md:px-8">
        <a href="#top" aria-label={t.home} className="text-ink">
          <LogoSVG width={120} height={20} />
        </a>

        <nav aria-label={t.label} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {t.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-caption text-ink-secondary transition hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={localePath[otherLocale]}
            hrefLang={otherLocale}
            aria-label={t.switchAria}
            className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-full border border-hairline px-3 text-caption font-semibold text-ink-secondary transition hover:text-ink"
          >
            {t.switchLabel}
          </a>
          <LineButton className="hidden !h-11 md:inline-flex">
            {t.lineCta}
          </LineButton>
        </div>
      </div>
    </header>
  )
}

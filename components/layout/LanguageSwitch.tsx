import React from 'react'
import { languages, localePath, locales, type Locale } from '@/constants/i18n'
import clsx from '@/utils/clsx'

/** TH | EN segmented switch; the current language is marked, per B9. */
export default function LanguageSwitch({
  locale,
  label
}: {
  locale: Locale
  label: string
}) {
  return (
    <nav aria-label={label} className="flex rounded-full bg-surface-3 p-1">
      {locales.map((option) => {
        const current = option === locale
        return (
          <a
            key={option}
            href={localePath[option]}
            hrefLang={option}
            lang={option}
            aria-label={languages[option].name}
            aria-current={current ? 'page' : undefined}
            className={clsx(
              'button-xsm rounded-full px-3 py-2 transition',
              current ? 'bg-ink text-ground' : 'text-ink-secondary hover:text-ink'
            )}
          >
            {languages[option].short}
          </a>
        )
      })}
    </nav>
  )
}

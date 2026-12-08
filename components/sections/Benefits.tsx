import React from 'react'
import { IconTile, Section, SectionHeader, stagger } from '@/components/ui'
import { benefitIcons } from '@/components/ui/icons'
import { dictionaries, type Locale } from '@/constants/i18n'
import clsx from '@/utils/clsx'

/** Five outcome driven benefits (A2 step 7) in a bento grid. */
export default function Benefits({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].benefits

  return (
    <Section id="benefits" labelledBy="benefits-title">
      <SectionHeader id="benefits-title" eyebrow={t.eyebrow} title={t.heading} />
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.items.map((item, index) => {
          const Icon = benefitIcons[item.icon]
          return (
            <li
              key={item.title}
              {...stagger(index)}
              data-spotlight
              className={clsx(
                'rounded-3xl border border-hairline bg-surface p-6 md:p-8',
                // 2 + 1 on the first row, 1 + 1 + 1 on the second
                index === 0 && 'lg:col-span-2',
                index === t.items.length - 1 && 'md:col-span-2 lg:col-span-1'
              )}
            >
              <IconTile>
                <Icon className="h-6 w-6" aria-hidden />
              </IconTile>
              <h3 className="title-1 mt-6 text-ink">{item.title}</h3>
              <p className="body-3 mt-2 max-w-text text-ink-secondary">{item.description}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

import React from 'react'
import type { IconType } from 'react-icons'
import {
  LuBedDouble,
  LuBuilding2,
  LuDatabase,
  LuShoppingBag,
  LuStethoscope,
  LuUtensils
} from 'react-icons/lu'
import { Card, Section, SectionHeader } from '@/components/ui'
import { dictionaries, type IndustryIcon, type Locale } from '@/constants/i18n'

// Colour-coded categories: a soft tint behind each icon, same treatment for all.
const ICONS: Record<IndustryIcon, { Icon: IconType; tint: string }> = {
  food: { Icon: LuUtensils, tint: 'bg-amber-400/10 text-amber-300' },
  stay: { Icon: LuBedDouble, tint: 'bg-sky-400/10 text-sky-300' },
  shop: { Icon: LuShoppingBag, tint: 'bg-rose-400/10 text-rose-300' },
  clinic: { Icon: LuStethoscope, tint: 'bg-emerald-400/10 text-emerald-300' },
  company: { Icon: LuBuilding2, tint: 'bg-accent/10 text-accent' },
  system: { Icon: LuDatabase, tint: 'bg-teal-400/10 text-teal-300' }
}

export default function Industries({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].industries

  return (
    <Section id="industries">
      <SectionHeader eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.items.map((item) => {
          const { Icon, tint } = ICONS[item.icon]
          return (
            <Card as="li" key={item.title}>
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tint}`}
              >
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-6 text-body font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-body text-ink-secondary">{item.description}</p>
            </Card>
          )
        })}
      </ul>
    </Section>
  )
}

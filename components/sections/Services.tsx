import React from 'react'
import type { IconType } from 'react-icons'
import {
  LuCheck,
  LuGlobe,
  LuLayoutDashboard,
  LuMapPin,
  LuSmartphone,
  LuWrench
} from 'react-icons/lu'
import { Card, LineButton, Section, SectionHeader } from '@/components/ui'
import { dictionaries, type Locale, type ServiceIcon } from '@/constants/i18n'
import { PRICE_FROM_THB } from '@/constants/site'

const ICONS: Record<ServiceIcon, IconType> = {
  website: LuGlobe,
  webapp: LuLayoutDashboard,
  mobile: LuSmartphone,
  care: LuWrench
}

export default function Services({ locale }: { locale: Locale }) {
  const { services: t, cta } = dictionaries[locale]

  return (
    <Section id="services">
      <SectionHeader eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />

      <div className="grid items-start gap-4 lg:grid-cols-[1fr_360px]">
        <Card className="!p-0">
          <ul className="divide-y divide-hairline">
            {t.items.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <li key={item.title} className="flex gap-4 p-6 md:p-8">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-body font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-body text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Card>

        <div className="flex flex-col gap-4 lg:sticky lg:top-24">
          <Card className="bg-surface-2 shadow-card">
            <p className="text-caption text-ink-tertiary">{t.price.label}</p>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="text-display font-semibold tabular-nums text-ink md:text-display-lg">
                {PRICE_FROM_THB.toLocaleString('en-US')}
              </span>
              <span className="text-body text-ink-secondary">{t.price.unit}</span>
            </p>
            <p className="text-caption text-ink-tertiary">{t.price.note}</p>
            <ul className="mt-6 flex flex-col gap-2">
              {t.price.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-caption text-ink-secondary"
                >
                  <LuCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <LineButton block className="mt-6">
              {cta.quote}
            </LineButton>
          </Card>

          <Card>
            <h3 className="flex items-center gap-2 text-body font-semibold text-ink">
              <LuMapPin className="h-4 w-4 text-accent" aria-hidden />
              {t.areaHeading}
            </h3>
            <p className="mt-2 text-caption text-ink-secondary">{t.area}</p>
          </Card>
        </div>
      </div>
    </Section>
  )
}

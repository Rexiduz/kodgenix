import React from 'react'
import { PiCheck, PiMapPin } from 'react-icons/pi'
import { IconTile, LineButton, Section, SectionHeader, stagger } from '@/components/ui'
import { industryIcons, serviceIcons } from '@/components/ui/icons'
import { dictionaries, type Locale } from '@/constants/i18n'
import { PRICE_FROM_THB } from '@/constants/site'

/** The offer: what is built, the starting price, and who it suits. */
export default function Services({ locale }: { locale: Locale }) {
  const { services: t, cta } = dictionaries[locale]

  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeader id="services-title" eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />

      <div className="mt-12 grid items-start gap-4 lg:grid-cols-3">
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {t.items.map((item, index) => {
            const Icon = serviceIcons[item.icon]
            return (
              <li
                key={item.title}
                {...stagger(index)}
                data-spotlight
                className="rounded-3xl border border-hairline bg-surface p-6 md:p-8"
              >
                <IconTile>
                  <Icon className="h-6 w-6" aria-hidden />
                </IconTile>
                <h3 className="title-2 mt-6 text-ink">{item.title}</h3>
                <p className="body-6 mt-2 text-ink-secondary">{item.description}</p>
              </li>
            )
          })}
        </ul>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <div
            {...stagger(1)}
            data-spotlight
            className="rounded-3xl border border-accent/40 bg-surface-2 p-6 md:p-8"
          >
            <p className="caption-1 text-ink-secondary">{t.price.label}</p>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="heading-2 text-ink">{PRICE_FROM_THB.toLocaleString('en-US')}</span>
              <span className="title-2 text-ink-secondary">{t.price.unit}</span>
            </p>
            <p className="caption-2 mt-2 text-ink-tertiary">{t.price.note}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {t.price.points.map((point) => (
                <li key={point} className="body-5 flex items-start gap-2 text-ink">
                  <PiCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <LineButton block shine className="mt-8">
              {cta.primary}
            </LineButton>
          </div>

          <div {...stagger(2)} className="flex gap-4 rounded-3xl border border-hairline bg-surface p-6">
            <PiMapPin className="h-6 w-6 shrink-0 text-accent" aria-hidden />
            <div>
              <h3 className="title-3 text-ink">{t.areaHeading}</h3>
              <p className="body-6 mt-1 text-ink-secondary">{t.area}</p>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-12">
        <h3 className="title-3 text-ink">{t.industriesHeading}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {t.industries.map((industry) => {
            const Icon = industryIcons[industry.icon]
            return (
              <li
                key={industry.label}
                className="caption-1 inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-2 text-ink-secondary"
              >
                <Icon className="h-4 w-4 text-accent" aria-hidden />
                {industry.label}
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}

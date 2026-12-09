import React from 'react'
import { PiCheckCircle, PiXCircle } from 'react-icons/pi'
import { Section, SectionHeader, stagger } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'

/** Problem to solution (A2 step 6): what goes wrong today, then the fix. */
export default function Problem({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].problem

  return (
    <Section id="problem" labelledBy="problem-title">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <SectionHeader
          id="problem-title"
          eyebrow={t.eyebrow}
          title={t.heading}
          className="lg:sticky lg:top-24 lg:self-start"
        />

        <div className="flex flex-col gap-3">
          <ul className="flex flex-col gap-3">
            {t.items.map((item, index) => (
              <li
                key={item.title}
                {...stagger(index)}
                className="flex gap-4 rounded-2xl border border-hairline bg-surface p-6"
              >
                <PiXCircle className="h-6 w-6 shrink-0 text-ink-tertiary" aria-hidden />
                <div>
                  <h3 className="title-2 text-ink">{item.title}</h3>
                  <p className="body-6 mt-1 text-ink-secondary">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div
            {...stagger(t.items.length)}
            className="flex gap-4 rounded-2xl border border-accent/40 bg-surface-2 p-6"
          >
            <PiCheckCircle className="h-6 w-6 shrink-0 text-accent" aria-hidden />
            <div>
              <h3 className="title-2 text-ink">{t.solutionTitle}</h3>
              <p className="body-6 mt-1 text-ink-secondary">{t.solution}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

import React from 'react'
import { Section, SectionHeader, stagger } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'

/** How it works, in three steps (A2 step 8). */
export default function Process({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].process

  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeader id="process-title" eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {t.steps.map((step, index) => (
          <li
            key={step.title}
            {...stagger(index)}
            data-spotlight
            className="rounded-3xl border border-hairline bg-surface p-6 md:p-8"
          >
            <span
              aria-hidden
              className="title-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 text-accent"
            >
              {index + 1}
            </span>
            <h3 className="title-1 mt-6 text-ink">{step.title}</h3>
            <p className="body-6 mt-2 text-ink-secondary">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

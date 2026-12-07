import React from 'react'
import { Section, SectionHeader } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'

/** A visual timeline: vertical on phones, horizontal from md. */
export default function Process({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].process

  return (
    <Section id="process">
      <SectionHeader eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />
      <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
        {t.steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 md:flex-col">
            {index < t.steps.length - 1 && (
              // Connector to the next step: down the gap on phones, across it from md.
              <span
                aria-hidden
                className="absolute left-6 top-12 h-[calc(100%_-_16px)] w-px bg-accent/30 md:left-12 md:top-6 md:h-px md:w-[calc(100%_-_24px)]"
              />
            )}
            <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-ground text-body font-semibold tabular-nums text-accent">
              {index + 1}
            </span>
            <div className="pt-2 md:pt-0">
              <h3 className="text-body font-semibold text-ink">{step.title}</h3>
              <p className="mt-1 text-body text-ink-secondary">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

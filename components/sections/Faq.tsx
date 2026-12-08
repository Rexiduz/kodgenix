import React from 'react'
import { PiPlus } from 'react-icons/pi'
import { Section, SectionHeader } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'

/** Objection handling in plain question and answer form (A2, A7 for AEO). */
export default function Faq({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].faq

  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-3">
        <SectionHeader
          id="faq-title"
          eyebrow={t.eyebrow}
          title={t.heading}
          intro={t.intro}
          className="lg:sticky lg:top-24 lg:self-start"
        />
        <div className="flex flex-col gap-3 lg:col-span-2">
          {t.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-hairline bg-surface transition open:bg-surface-2"
            >
              <summary className="title-2 flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-6 text-ink transition hover:text-ink-secondary">
                {item.question}
                <PiPlus
                  className="h-5 w-5 shrink-0 text-ink-tertiary transition duration-500 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="body-3 px-6 pb-6 text-ink-secondary">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

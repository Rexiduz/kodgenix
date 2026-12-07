import React from 'react'
import { LuPlus } from 'react-icons/lu'
import { Section, SectionHeader } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'

/** Native <details>: no JavaScript, and every answer stays in the HTML for search engines. */
export default function Faq({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].faq

  return (
    <Section id="faq">
      <SectionHeader eyebrow={t.eyebrow} title={t.heading} />
      <div className="divide-y divide-hairline rounded-3xl border border-hairline bg-surface">
        {t.items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex min-h-[64px] cursor-pointer items-center justify-between gap-4 px-6 py-4 text-body font-semibold text-ink md:px-8">
              {item.question}
              <LuPlus
                className="h-6 w-6 shrink-0 text-accent transition group-open:rotate-45"
                aria-hidden
              />
            </summary>
            <p className="max-w-text px-6 pb-6 text-body text-ink-secondary md:px-8">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  )
}

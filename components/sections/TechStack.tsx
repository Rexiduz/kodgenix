import React from 'react'
import Image from 'next/image'
import { Section, SectionHeader } from '@/components/ui'
import { Backend_skill, Frontend_data } from '@/constants'
import { dictionaries, type Locale } from '@/constants/i18n'

const tools = [...Frontend_data, ...Backend_skill]

export default function TechStack({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].tech

  return (
    <Section id="skills">
      <SectionHeader eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />
      <ul className="grid grid-cols-4 gap-4 sm:grid-cols-6 lg:grid-cols-8">
        {tools.map((tool) => (
          <li
            key={tool.skill_name}
            className="flex flex-col items-center gap-2 text-center"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-hairline bg-surface">
              <Image
                src={tool.Image}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
            </span>
            <span className="text-caption text-ink-tertiary">{tool.skill_name}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

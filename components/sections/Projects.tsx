import React from 'react'
import Image from 'next/image'
import { LuArrowUpRight } from 'react-icons/lu'
import { Section, SectionHeader } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'
import { projects } from '@/constants/projects'

export default function Projects({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].projects

  return (
    <Section id="projects">
      <SectionHeader eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />
      <ul className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.title}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-surface transition hover:border-accent/30 hover:shadow-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.src}
                  alt={`${t.imageAltPrefix} ${project.title}`}
                  fill
                  sizes="(min-width: 768px) 544px, 100vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="text-caption text-accent">{project.tag[locale]}</p>
                <h3 className="mt-1 text-body font-semibold text-ink">{project.title}</h3>
                <p className="mt-2 flex-1 text-body text-ink-secondary">
                  {project.description[locale]}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-caption font-semibold text-ink">
                  {t.visit}
                  <LuArrowUpRight
                    className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

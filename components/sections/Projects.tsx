import React from 'react'
import Image from 'next/image'
import { PiArrowUpRight } from 'react-icons/pi'
import { Section, SectionHeader, stagger } from '@/components/ui'
import { Backend_skill, Frontend_data } from '@/constants'
import { dictionaries, type Locale } from '@/constants/i18n'
import { projects } from '@/constants/projects'

const tools = [...Frontend_data, ...Backend_skill]

/** Social proof (A2 step 9): live work rather than invented testimonials. */
export default function Projects({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].projects

  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeader id="projects-title" eyebrow={t.eyebrow} title={t.heading} intro={t.intro} />

      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.title} {...stagger(index)}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-spotlight
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-surface transition hover:border-accent/40 hover:bg-surface-2 active:scale-[0.99]"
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
                <p className="caption-4 text-accent">{project.tag[locale]}</p>
                <h3 className="title-1 mt-1 text-ink">{project.title}</h3>
                <p className="body-6 mt-2 flex-1 text-ink-secondary">
                  {project.description[locale]}
                </p>
                <span className="button-sm mt-6 inline-flex items-center gap-1 text-ink">
                  {t.visit}
                  <PiArrowUpRight
                    className="h-4 w-4 transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <h3 className="title-3 text-ink">{t.toolsHeading}</h3>
        {/* An endless strip: the list is rendered twice and slides by half */}
        <div className="marquee mt-4 overflow-hidden">
          <div className="marquee-track">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 gap-2 pr-2">
                {tools.map((tool) => (
                  <li
                    key={tool.skill_name}
                    className="caption-1 inline-flex shrink-0 items-center gap-2 rounded-full border border-hairline bg-surface py-1 pl-1 pr-3 text-ink-secondary"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface-3">
                      <Image src={tool.Image} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                    </span>
                    {tool.skill_name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

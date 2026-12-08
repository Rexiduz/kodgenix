import React from 'react'
import Image from 'next/image'
import { PiMapPin } from 'react-icons/pi'
import { LineButton } from '@/components/ui'
import { benefitIcons } from '@/components/ui/icons'
import { dictionaries, type Locale } from '@/constants/i18n'
import { projects } from '@/constants/projects'
import clsx from '@/utils/clsx'

// Where each floating badge sits around the showcase (wide screens only)
const chipPlacement = ['-left-12 top-16', '-right-12 top-1/3', 'bottom-16 left-16']

/** Entrance order on load: each step starts 80 ms after the one before. */
const step = (index: number) => ({ animationDelay: `${index * 80}ms` })

/**
 * Above the fold (landing-page-design A2): headline, subheadline, one CTA,
 * one proof signal and the hero visual. It rises in on load instead of
 * waiting for a scroll reveal, so the largest paint is not held back.
 */
export default function Hero({ locale }: { locale: Locale }) {
  const { hero: t, cta } = dictionaries[locale]

  return (
    <section aria-labelledby="hero-title" className="relative isolate px-4 pt-24 md:px-8">
      {/* Grid and light behind the heading */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[960px] overflow-hidden"
      >
        <div className="hero-grid absolute inset-0" />
        <div className="hero-light absolute inset-x-0 top-0 h-[640px]" />
      </div>

      <div className="mx-auto flex max-w-page flex-col items-center pt-8 text-center md:pt-16">
        <p
          className="rise caption-1 inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/80 px-3 py-1 text-ink-secondary backdrop-blur-xl"
          style={step(0)}
        >
          <PiMapPin className="h-4 w-4 text-accent" aria-hidden />
          {t.eyebrow}
        </p>

        <h1
          id="hero-title"
          className="rise hero-heading heading-3 mt-6 max-w-hero md:heading-1"
          style={step(1)}
        >
          {t.titleLines.map((line, index) => (
            <span key={line} className="block">
              {index > 0 && ' '}
              {line}
            </span>
          ))}
        </h1>

        <p className="rise body-7 mt-6 max-w-hero text-ink-secondary" style={step(2)}>
          {t.subtitle}
        </p>

        <div className="rise mt-8 flex flex-col items-center gap-3" style={step(3)}>
          <LineButton id="hero-cta" shine>
            {cta.primary}
          </LineButton>
          <p className="caption-2 text-ink-tertiary">{cta.reassurance}</p>
        </div>

        {/* Proof signal: real projects, linked further down the page */}
        <div className="rise mt-12 flex flex-col items-center gap-3" style={step(4)}>
          <p className="caption-4 text-ink-tertiary">{t.proofLabel}</p>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-x-6">
            {projects.map((project) => (
              <li key={project.title} className="title-4 text-ink-secondary md:title-3">
                {project.title}
              </li>
            ))}
          </ul>
        </div>

        <figure className="rise mt-16 w-full max-w-[960px]" style={step(5)}>
          <div className="relative">
            {/* Violet glow pooling under the frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -bottom-16 -top-8 -z-10 bg-[radial-gradient(closest-side,rgba(139,108,255,0.35),transparent)]"
            />
            <div className="unfold rounded-2xl border border-hairline bg-surface p-2 shadow-[0_32px_96px_rgba(0,0,0,0.6)]">
              <div className="flex gap-2 px-2 pb-2 pt-1" aria-hidden>
                <span className="h-3 w-3 rounded-full bg-surface-3" />
                <span className="h-3 w-3 rounded-full bg-surface-3" />
                <span className="h-3 w-3 rounded-full bg-surface-3" />
              </div>
              {/* 16 px outer radius, 8 px gap: 8 px inner radius (B3) */}
              <div className="relative aspect-[1417/783] overflow-hidden rounded-lg">
                <Image
                  src="/zqcargo.png"
                  alt={t.showcaseAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 944px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {t.chips.map((chip, index) => {
              const Icon = benefitIcons[chip.icon]
              return (
                <span
                  key={chip.label}
                  aria-hidden
                  className={clsx('absolute hidden lg:block', chipPlacement[index])}
                >
                  <span
                    className="float caption-1 inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/80 px-3 py-2 text-ink backdrop-blur-xl"
                    style={{ animationDelay: `${index * -2}s` }}
                  >
                    <Icon className="h-4 w-4 text-accent" />
                    {chip.label}
                  </span>
                </span>
              )
            })}
          </div>
          <figcaption className="caption-2 mt-3 text-ink-tertiary">{t.showcaseCaption}</figcaption>
        </figure>
      </div>
    </section>
  )
}

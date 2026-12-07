import React from 'react'
import Image from 'next/image'
import { LuCheck, LuMapPin } from 'react-icons/lu'
import { GhostButton, LineButton } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'
import { PRICE_FROM_THB } from '@/constants/site'

export default function Hero({ locale }: { locale: Locale }) {
  const { hero: t, cta } = dictionaries[locale]

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-4 pb-20 pt-32 md:px-8 md:pb-24 md:pt-40"
    >
      {/* One soft glow behind the headline: the page's only decorative light */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="mx-auto grid max-w-page items-center gap-12 md:grid-cols-2">
        <div className="max-w-text">
          <p className="inline-flex h-8 items-center gap-2 rounded-full border border-hairline bg-surface px-3 text-caption text-ink-secondary">
            <LuMapPin className="h-4 w-4 text-accent" aria-hidden />
            {t.badge}
          </p>

          <h1 className="mt-6 text-display font-semibold text-ink md:text-display-lg">
            {t.titleBefore}{' '}
            {/* inline-block keeps the highlighted phrase from breaking mid-way */}
            <span className="inline-block text-accent">{t.titleHighlight}</span>
          </h1>

          <p className="mt-4 text-body text-ink-secondary">{t.description}</p>

          <p className="mt-8 flex flex-wrap items-baseline gap-x-2">
            <span className="text-caption text-ink-tertiary">{t.priceLabel}</span>
            <span className="text-title font-semibold tabular-nums text-ink">
              {PRICE_FROM_THB.toLocaleString('en-US')}
            </span>
            <span className="text-caption text-ink-secondary">
              {t.priceUnit} · {t.priceNote}
            </span>
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <LineButton>{cta.line}</LineButton>
            <GhostButton href="#projects">{t.secondaryCta}</GhostButton>
          </div>

          <ul className="mt-8 flex flex-col gap-2">
            {t.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-caption text-ink-secondary"
              >
                <LuCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <figure className="rounded-3xl border border-hairline bg-surface p-2 shadow-card">
          <div className="flex items-center gap-2 px-4 py-3" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-2 rounded-full bg-ground px-3 text-caption text-ink-tertiary">
              zq-cargo.com
            </span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image
              src="/zqcargo.png"
              alt={t.showcaseAlt}
              fill
              priority
              sizes="(min-width: 768px) 544px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="px-4 py-3 text-caption text-ink-secondary">
            {t.showcaseCaption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

import React from 'react'
import Link from 'next/link'
import { PiEnvelopeSimple, PiGithubLogo, PiLinkedinLogo } from 'react-icons/pi'
import type { IconType } from 'react-icons'
import LogoSVG from '@/components/ui/LogoSVG'
import { dictionaries, localePath, sectionHref, type Locale } from '@/constants/i18n'
import { LINE_ID, LINE_URL, SITE_NAME } from '@/constants/site'

export default function Footer({ locale }: { locale: Locale }) {
  const { footer: t, nav } = dictionaries[locale]
  const {
    NEXT_PUBLIC_APP_NAME: appName = SITE_NAME,
    NEXT_PUBLIC_GITHUB: github,
    NEXT_PUBLIC_LINKEDIN: linkedIn,
    NEXT_PUBLIC_EMAIL: email
  } = process.env

  const socials = [
    github && { href: github, label: 'GitHub', Icon: PiGithubLogo },
    linkedIn && { href: linkedIn, label: 'LinkedIn', Icon: PiLinkedinLogo },
    email && { href: `mailto:${email}`, label: 'Email', Icon: PiEnvelopeSimple }
  ].filter(Boolean) as { href: string; label: string; Icon: IconType }[]

  return (
    // Bottom padding clears the floating LINE bar on phones.
    <footer className="border-t border-hairline px-4 pb-24 pt-12 md:px-8 md:pb-12">
      <div className="mx-auto grid max-w-page gap-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link href={localePath[locale]} aria-label={nav.home} className="inline-block text-ink">
            <LogoSVG width={120} height={20} />
          </Link>
          <p className="caption-2 mt-4 max-w-text text-ink-tertiary">{t.tagline}</p>
        </div>

        <nav aria-label={t.menuHeading}>
          <h2 className="title-4 text-ink">{t.menuHeading}</h2>
          <ul className="mt-4 flex flex-col gap-2">
            {nav.links.map((link) => (
              <li key={link.id}>
                <a
                  href={sectionHref(locale, link.id)}
                  className="caption-2 text-ink-secondary transition hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="title-4 text-ink">{t.contactHeading}</h2>
          <p className="caption-2 mt-4 text-ink-secondary">
            LINE:{' '}
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline underline-offset-4 transition hover:text-line-brand"
            >
              {LINE_ID}
            </a>
          </p>
          {socials.length > 0 && (
            <ul className="mt-4 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink-secondary transition hover:bg-surface-3 hover:text-ink active:scale-[0.98]"
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <p className="caption-5 mx-auto mt-12 max-w-page text-ink-tertiary">
        &copy; {new Date().getFullYear()} {appName}
      </p>
    </footer>
  )
}

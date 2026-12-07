import React from 'react'
import { RxGithubLogo, RxLinkedinLogo } from 'react-icons/rx'
import { MdOutlineEmail } from 'react-icons/md'
import LogoSVG from '@/components/ui/LogoSVG'
import { dictionaries, type Locale } from '@/constants/i18n'
import { LINE_ID, SITE_NAME } from '@/constants/site'

export default function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].footer
  const {
    NEXT_PUBLIC_APP_NAME: appName = SITE_NAME,
    NEXT_PUBLIC_GITHUB: github,
    NEXT_PUBLIC_LINKEDIN: linkedIn,
    NEXT_PUBLIC_EMAIL: email
  } = process.env

  const socials = [
    github && { href: github, label: 'GitHub', Icon: RxGithubLogo },
    linkedIn && { href: linkedIn, label: 'LinkedIn', Icon: RxLinkedinLogo },
    email && { href: `mailto:${email}`, label: 'Email', Icon: MdOutlineEmail }
  ].filter(Boolean) as { href: string; label: string; Icon: typeof RxGithubLogo }[]

  return (
    // Bottom padding clears the mobile LINE bar.
    <footer className="border-t border-hairline px-4 pb-32 pt-12 md:px-8 md:pb-12">
      <div className="mx-auto flex max-w-page flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="text-ink">
            <LogoSVG width={120} height={20} />
          </span>
          <p className="mt-2 text-caption text-ink-tertiary">
            {t.tagline} · LINE: {LINE_ID}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-secondary transition hover:bg-surface hover:text-ink"
            >
              <Icon className="h-6 w-6" aria-hidden />
            </a>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-page text-caption text-ink-tertiary">
        &copy; {new Date().getFullYear()} {appName}
      </p>
    </footer>
  )
}

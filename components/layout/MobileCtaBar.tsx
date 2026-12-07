import React from 'react'
import { LineButton } from '@/components/ui'
import { dictionaries, type Locale } from '@/constants/i18n'

/** Keeps the primary action in the thumb zone on phones. */
export default function MobileCtaBar({ locale }: { locale: Locale }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-ground/90 px-4 pb-4 pt-3 backdrop-blur-md md:hidden">
      <LineButton block>{dictionaries[locale].cta.line}</LineButton>
    </div>
  )
}

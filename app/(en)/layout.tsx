import '../globals.css'
import SiteShell from '@/components/layout/SiteShell'
import { buildMetadata } from '@/utils/seo'
import { anuphan } from '../fonts'

export const metadata = buildMetadata('en')

export default function EnglishLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={anuphan.variable}>
      <body className="bg-ground font-sans text-body text-ink antialiased">
        <SiteShell locale="en">{children}</SiteShell>
      </body>
    </html>
  )
}

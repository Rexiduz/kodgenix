import '../globals.css'
import SiteShell from '@/components/layout/SiteShell'
import { buildMetadata } from '@/utils/seo'
import { anuphan } from '../fonts'

export const metadata = buildMetadata('th')

export default function ThaiLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th" className={anuphan.variable}>
      <body className="bg-ground font-sans text-body text-ink antialiased">
        <SiteShell locale="th">{children}</SiteShell>
      </body>
    </html>
  )
}

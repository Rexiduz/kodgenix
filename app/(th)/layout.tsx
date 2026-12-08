import '../globals.css'
import SiteShell from '@/components/layout/SiteShell'
import { buildMetadata } from '@/utils/seo'
import { fontVariables } from '../fonts'

export const metadata = buildMetadata('th')

// Marks the document before first paint so scroll reveals can start hidden
// without a flash; without JavaScript everything simply stays visible.
const markJs = "document.documentElement.classList.add('js')"

export default function ThaiLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: markJs }} />
      </head>
      <body className="body-3">
        <SiteShell locale="th">{children}</SiteShell>
      </body>
    </html>
  )
}

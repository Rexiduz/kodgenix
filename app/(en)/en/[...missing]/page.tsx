import { notFound } from 'next/navigation'

// With two root layouts there is no app-wide not-found page, so unknown
// paths land here and render this locale's branded 404 instead.
export default function MissingPage() {
  notFound()
}

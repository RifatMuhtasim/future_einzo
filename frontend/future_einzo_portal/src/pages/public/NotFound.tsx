import { Link } from 'react-router-dom'

import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useTenantPaths } from '../../tenant/useTenant'

/** A URL that matches nothing inside a school's site. */
export default function NotFound() {
  const paths = useTenantPaths()
  useDocumentTitle('Page not found')
  return (
    <main className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-slate-600">The address may be mistyped, or the page may have moved.</p>
      <Link to={paths.home} className="mt-6 inline-block text-sm font-medium text-brand-700 underline">
        Go to the school's home page
      </Link>
    </main>
  )
}

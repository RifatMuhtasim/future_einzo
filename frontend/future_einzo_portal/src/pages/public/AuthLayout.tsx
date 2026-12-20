import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { Avatar, Card, LoadingState } from '../../components/ui'
import { useTenant, useTenantPaths } from '../../tenant/useTenant'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useSchoolPage } from './useSchoolPage'

/** Frame shared by login and signup. It names the school the visitor is
 * signing in to, because credentials only ever work for that one school. */
export default function AuthLayout({ title, children }: { title: string; children: ReactNode }) {
  const { slug: schoolSlug, byDomain } = useTenant()
  const paths = useTenantPaths()
  const { data, isLoading, isError } = useSchoolPage(schoolSlug)
  useDocumentTitle(data ? `${title} · ${data.school.name}` : null)

  if (isLoading) return <LoadingState />
  if (isError || !data) {
    return (
      <main className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">School not found</h1>
        <p className="mt-2 text-slate-600">Check the web address, or ask your school for the correct link.</p>
        {!byDomain && (
          <Link to="/" className="mt-6 inline-block text-sm font-medium text-brand-700 underline">
            Find your school
          </Link>
        )}
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
      <Link to={paths.home} className="mb-6 flex items-center justify-center gap-3">
        {data.logo ? (
          <img src={data.logo} alt="" className="h-12 w-12 rounded-lg object-cover" />
        ) : (
          <Avatar name={data.school.name} size={48} />
        )}
        <span className="text-xl font-semibold">{data.school.name}</span>
      </Link>
      <Card>
        <h1 className="mb-4 text-xl font-semibold">{title}</h1>
        {children}
      </Card>
    </main>
  )
}

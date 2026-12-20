import { useParams } from 'react-router-dom'
import type { ReactNode } from 'react'

import { ErrorState, LoadingState } from '../components/ui'
import { useI18n } from '../i18n/I18nContext'
import { TenantProvider } from './TenantContext'
import { useHostSchool } from './useHostSchool'

/** Wraps the whole app: shows loading / error while the host is being
 * identified, then hands `school | null` to its children. */
export function HostGate({ children }: { children: (school: { slug: string } | null) => ReactNode }) {
  const query = useHostSchool()
  const { t } = useI18n()
  if (query.isLoading) return <LoadingState label={t.common.loading} />
  if (query.isError) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <ErrorState message={t.common.networkError} onRetry={() => query.refetch()} />
      </div>
    )
  }
  return <>{children(query.data ?? null)}</>
}

/** A school served by its own domain: routes have no slug prefix. */
export function DomainTenant({ slug, children }: { slug: string; children: ReactNode }) {
  return <TenantProvider tenant={{ slug, base: '', byDomain: true }}>{children}</TenantProvider>
}

/** A school addressed by path on the shared host: /:schoolSlug/... */
export function PathTenant({ children }: { children: ReactNode }) {
  const { schoolSlug = '' } = useParams()
  return <TenantProvider tenant={{ slug: schoolSlug, base: `/${schoolSlug}`, byDomain: false }}>{children}</TenantProvider>
}

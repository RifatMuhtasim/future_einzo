import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { studentsApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import { Avatar, Card, EmptyState, ErrorState, LoadingState, PageHeader, StatusChip } from '../../components/ui'
import { useTenantPaths } from '../../tenant/useTenant'

export default function ChildrenHome() {
  const { account } = useAuth()
  const paths = useTenantPaths()
  const query = useQuery({ queryKey: ['students', 'mine'], queryFn: () => studentsApi.list() })
  const base = `${paths.app}/children`

  return (
    <>
      <PageHeader
        title={`Welcome, ${account?.full_name.split(' ')[0] ?? ''}`}
        subtitle="Your children and where their applications stand."
        actions={
          <Link to={`${base}/new`} className="rounded-lg bg-warm-600 px-4 py-2 text-sm font-medium text-white hover:bg-warm-800">
            + Add a child
          </Link>
        }
      />
      {query.isLoading && <LoadingState />}
      {query.isError && <ErrorState message={errorMessage(query.error)} onRetry={() => query.refetch()} />}
      {query.data?.length === 0 && (
        <EmptyState title="No children added yet">
          <Link to={`${base}/new`} className="font-medium text-warm-800 underline">Add your first child</Link> to start an admission request.
        </EmptyState>
      )}
      <ul className="grid gap-4 sm:grid-cols-2">
        {query.data?.map((child) => (
          <li key={child.id}>
            <Link to={`${base}/${child.id}`}>
              <Card className="flex items-center gap-4 transition-shadow hover:shadow-md">
                <Avatar src={child.photo} name={child.full_name} size={56} />
                <div>
                  <p className="font-semibold">{child.full_name}</p>
                  {child.admission_status && <StatusChip status={child.admission_status} />}
                </div>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

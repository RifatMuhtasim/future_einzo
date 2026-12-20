import { useMutation } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { impersonationApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import StudentProfileEditor from '../../components/StudentProfileEditor'
import { ErrorState, LoadingState } from '../../components/ui'
import { isManager } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

type Mode = 'parent' | 'student'

/** Opens a student's profile the way their parent (or the student) sees it.
 * Nothing about the signed-in staff member changes: the server logs the view
 * first (actor, student, time), and the banner keeps it visible on screen. */
export default function ViewAsPage() {
  const { studentId = '' } = useParams()
  const [search] = useSearchParams()
  const mode: Mode = search.get('mode') === 'student' ? 'student' : 'parent'
  // Keyed so that a different student or mode is a fresh mount, which logs its
  // own view before showing anything.
  return <ViewAs key={`${studentId}:${mode}`} studentId={studentId} mode={mode} />
}

function ViewAs({ studentId, mode }: { studentId: string; mode: Mode }) {
  const { account } = useAuth()
  const paths = useTenantPaths()
  const start = useMutation({ mutationFn: () => impersonationApi.start(studentId, mode) })
  const { mutate } = start
  const started = useRef(false)

  // The ref stops React StrictMode's double effect from logging the view twice.
  useEffect(() => {
    if (started.current) return
    started.current = true
    mutate()
  }, [mutate])

  const back = `${paths.app}/students/${studentId}`

  if (start.isPending || start.isIdle) return <LoadingState label="Opening profile…" />
  if (start.isError) {
    return <ErrorState message={errorMessage(start.error, 'This profile could not be opened.')} />
  }

  return (
    <>
      <div role="status" className="sticky top-0 z-10 -mx-4 -mt-4 mb-6 flex flex-wrap items-center justify-between gap-3 bg-warm-600 px-4 py-3 text-sm text-white md:-mx-8 md:-mt-8 md:px-8">
        <p>
          <strong>Viewing as {mode === 'parent' ? `parent${start.data?.parent ? ` (${start.data.parent.full_name})` : ' (no parent linked)'}` : 'student'}.</strong>{' '}
          You are still signed in as {account?.full_name}. This view was logged.
        </p>
        <Link to={back} className="rounded-lg bg-white px-3 py-1.5 font-medium text-warm-800 hover:bg-warm-50">
          Exit view
        </Link>
      </div>
      <StudentProfileEditor studentId={studentId} asParent canRequestAdmission={account ? isManager(account.role) : false} />
    </>
  )
}

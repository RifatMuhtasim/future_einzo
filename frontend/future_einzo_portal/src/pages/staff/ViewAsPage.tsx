import { useMutation } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

import { errorMessage } from '../../api/client'
import { impersonationApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import StudentProfileEditor from '../../components/StudentProfileEditor'
import { ButtonLink, ErrorState, LoadingState } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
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
  const { t, f } = useI18n()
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

  if (start.isPending || start.isIdle) return <LoadingState label={t.viewAs.opening} />
  if (start.isError) {
    return <ErrorState message={errorMessage(start.error, t.viewAs.openError)} />
  }

  return (
    <>
      <div
        role="status"
        className="sticky top-16 z-10 -mx-4 -mt-6 mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-sun-300 bg-sun-100 px-4 py-3 text-sm text-sun-800 sm:-mx-6 sm:px-6 lg:-mx-8 lg:-mt-8 lg:px-8"
      >
        <p>
          <strong>
            {mode === 'parent'
              ? start.data?.parent
                ? f(t.viewAs.asParent, { name: start.data.parent.full_name })
                : t.viewAs.asParentNone
              : t.viewAs.asStudent}
          </strong>{' '}
          {f(t.viewAs.stillYou, { name: account?.full_name ?? '' })}
        </p>
        <ButtonLink to={back} variant="secondary" size="sm">
          {t.viewAs.exit}
        </ButtonLink>
      </div>
      <StudentProfileEditor studentId={studentId} asParent canRequestAdmission={account ? isManager(account.role) : false} />
    </>
  )
}

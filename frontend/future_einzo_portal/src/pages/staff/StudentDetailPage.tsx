import { Link, useParams } from 'react-router-dom'

import { useAuth } from '../../auth/AuthContext'
import StudentProfileEditor from '../../components/StudentProfileEditor'
import { PageHeader } from '../../components/ui'
import { isManager } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

export default function StudentDetailPage() {
  const { studentId = '' } = useParams()
  const { account } = useAuth()
  const paths = useTenantPaths()
  const base = paths.app

  return (
    <>
      <PageHeader
        title="Student profile"
        subtitle="View and edit this student's details."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to={`${base}/view-as/${studentId}?mode=parent`} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-100">
              View as parent
            </Link>
            <Link to={`${base}/view-as/${studentId}?mode=student`} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-100">
              View as student
            </Link>
          </div>
        }
      />
      <Link to={`${base}/students`} className="mb-4 inline-block text-sm text-brand-700 hover:underline">
        ← All students
      </Link>
      <StudentProfileEditor studentId={studentId} canRequestAdmission={account ? isManager(account.role) : false} />
    </>
  )
}

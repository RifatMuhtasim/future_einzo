import { Link, useParams } from 'react-router-dom'

import StudentProfileEditor from '../../components/StudentProfileEditor'
import { PageHeader } from '../../components/ui'
import { useTenantPaths } from '../../tenant/useTenant'

export default function ChildPage() {
  const { childId = '' } = useParams()
  const paths = useTenantPaths()
  return (
    <>
      <PageHeader title="Child profile" subtitle="Keep your child's details up to date." />
      <Link to={`${paths.app}/children`} className="mb-4 inline-block text-sm text-warm-800 hover:underline">
        ← My children
      </Link>
      <StudentProfileEditor studentId={childId} asParent canRequestAdmission />
    </>
  )
}

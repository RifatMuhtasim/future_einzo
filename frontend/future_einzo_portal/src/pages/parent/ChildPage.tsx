import { Link, useParams } from 'react-router-dom'

import { useAuth } from '../../auth/AuthContext'
import StudentProfileEditor from '../../components/StudentProfileEditor'
import { PageHeader } from '../../components/ui'

export default function ChildPage() {
  const { childId = '' } = useParams()
  const { account } = useAuth()
  return (
    <>
      <PageHeader title="Child profile" subtitle="Keep your child's details up to date." />
      <Link to={`/${account?.school.slug}/app/children`} className="mb-4 inline-block text-sm text-warm-800 hover:underline">
        ← My children
      </Link>
      <StudentProfileEditor studentId={childId} asParent canRequestAdmission />
    </>
  )
}

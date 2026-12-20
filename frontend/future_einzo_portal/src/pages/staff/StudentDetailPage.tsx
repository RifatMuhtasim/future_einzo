import { Eye } from 'lucide-react'
import { useParams } from 'react-router-dom'

import { useAuth } from '../../auth/AuthContext'
import StudentProfileEditor from '../../components/StudentProfileEditor'
import { ButtonLink, PageHeader } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { isManager } from '../../nav'
import { useTenantPaths } from '../../tenant/useTenant'

export default function StudentDetailPage() {
  const { studentId = '' } = useParams()
  const { account } = useAuth()
  const { t } = useI18n()
  const base = useTenantPaths().app

  return (
    <>
      <PageHeader
        title={t.students.profileTitle}
        subtitle={t.students.profileSubtitle}
        back={{ to: `${base}/students`, label: t.students.allStudents }}
        actions={
          <>
            <ButtonLink to={`${base}/view-as/${studentId}?mode=parent`} variant="secondary" size="sm" icon={<Eye size={16} aria-hidden />}>
              {t.students.viewAsParent}
            </ButtonLink>
            <ButtonLink to={`${base}/view-as/${studentId}?mode=student`} variant="secondary" size="sm" icon={<Eye size={16} aria-hidden />}>
              {t.students.viewAsStudent}
            </ButtonLink>
          </>
        }
      />
      <StudentProfileEditor studentId={studentId} canRequestAdmission={account ? isManager(account.role) : false} />
    </>
  )
}

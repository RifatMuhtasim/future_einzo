import { useParams } from 'react-router-dom'

import StudentProfileEditor from '../../components/StudentProfileEditor'
import { PageHeader } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'
import { useTenantPaths } from '../../tenant/useTenant'

export default function ChildPage() {
  const { childId = '' } = useParams()
  const paths = useTenantPaths()
  const { t } = useI18n()
  return (
    <>
      <PageHeader title={t.parent.childProfile} subtitle={t.parent.childProfileSubtitle} back={{ to: `${paths.app}/children`, label: t.nav.children }} />
      <StudentProfileEditor studentId={childId} asParent canRequestAdmission />
    </>
  )
}

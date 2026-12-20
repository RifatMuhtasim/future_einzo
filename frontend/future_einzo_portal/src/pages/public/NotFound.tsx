import { Compass } from 'lucide-react'

import { ButtonLink } from '../../components/ui'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useI18n } from '../../i18n/I18nContext'
import { useTenantPaths } from '../../tenant/useTenant'

/** A URL that matches nothing inside a school's site. */
export default function NotFound() {
  const paths = useTenantPaths()
  const { t } = useI18n()
  useDocumentTitle(t.notFound.title)
  return (
    <main id="main" className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <span aria-hidden className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Compass size={28} />
      </span>
      <h1 className="text-2xl font-bold">{t.notFound.title}</h1>
      <p className="mt-2 text-ink-muted">{t.notFound.body}</p>
      <ButtonLink to={paths.home} variant="secondary" className="mt-6">
        {t.notFound.home}
      </ButtonLink>
    </main>
  )
}

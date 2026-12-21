import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button, Message, TextField } from '../components/form'
import { fill, useStrings } from '../i18n'
import { useSyncAll } from '../sync/useSync'
import { portalUrl } from './schoolStore'
import { signIn, useSession, type SignInResult } from './session'

/** Sign-in to the school saved on this device. There is no school field. */
export function SignInScreen() {
  const t = useStrings()
  const navigate = useNavigate()
  const sync = useSyncAll()
  const { school, notice } = useSession()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState<Exclude<SignInResult, { ok: true }> | null>(null)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setFailed(null)
    const result = await signIn(identifier, password).catch(
      (): SignInResult => ({ ok: false, reason: 'unknown' }),
    )
    setBusy(false)
    if (result.ok) {
      // Signed in: this screen is about to be replaced by the app. Open Home
      // and pull the school's data straight away.
      navigate('/', { replace: true })
      sync.mutate()
      return
    }
    setFailed(result)
    setPassword('')
  }

  const parentPortal = portalUrl(school?.domain ?? null)
  const errorText = failed ? failureText(failed, t) : null

  return (
    <section className="mx-auto w-full max-w-md space-y-5 p-4">
      <div>
        <h1 className="text-2xl font-semibold">{t.signin.title}</h1>
        {school && (
          <p className="mt-1 text-slate-600">
            {t.signin.forSchool} <strong className="text-slate-900">{school.name}</strong>
          </p>
        )}
      </div>

      {notice === 'expired' && <Message tone="info">{t.signin.expired}</Message>}
      {notice === 'notStaff' && (
        <Message tone="info">
          {t.signin.parent}
          {parentPortal && (
            <>
              {' '}
              <a
                href={parentPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline"
              >
                {t.signin.parentLink}
              </a>
            </>
          )}
        </Message>
      )}
      {errorText && <Message tone="error">{errorText}</Message>}

      <form onSubmit={submit} className="space-y-4" noValidate>
        <TextField
          label={t.signin.identifier}
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          autoFocus
        />
        <TextField
          label={t.signin.password}
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />
        <Button
          type="submit"
          block
          busy={busy}
          busyLabel={t.signin.submitting}
          disabled={!identifier.trim() || !password}
        >
          {t.signin.submit}
        </Button>
      </form>

      <p className="text-center text-sm text-slate-600">{t.signin.noAccount}</p>
    </section>
  )
}

function failureText(
  failed: Exclude<SignInResult, { ok: true }>,
  t: ReturnType<typeof useStrings>,
): string | null {
  switch (failed.reason) {
    case 'invalid':
      return failed.message // the server's own generic message, as-is
    case 'throttled':
      return failed.retryAfterSeconds
        ? fill(t.signin.errors.throttledWait, { seconds: failed.retryAfterSeconds })
        : t.signin.errors.throttled
    case 'offline':
      return t.signin.errors.offline
    case 'deviceBusy':
      return fill(t.signin.errors.deviceBusy, { school: failed.ownerSlug })
    case 'notStaff':
      return null // explained by the parent notice above the form
    default:
      return t.signin.errors.unknown
  }
}

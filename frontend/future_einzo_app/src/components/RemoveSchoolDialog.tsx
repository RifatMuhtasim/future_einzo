import { useEffect, useRef, useState } from 'react'

import { pendingChanges, removeSchool } from '../auth/session'
import { fill, useStrings } from '../i18n'
import { useSyncAll } from '../sync/useSync'
import { Button, Message } from './form'

/** Confirms removing the school. If changes are still queued it says so and
 * offers only "cancel" or "sync first": queued work is never discarded here. */
export function RemoveSchoolDialog({ onClose }: { onClose: () => void }) {
  const t = useStrings()
  const sync = useSyncAll()
  const [pending, setPending] = useState<number | null>(null) // null: still counting
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let current = true
    void pendingChanges().then((count) => current && setPending(count))
    return () => {
      current = false
    }
  }, [])

  // Focus once, when the dialog opens. (Not in the effect below: that one
  // re-runs whenever `busy` changes and would pull focus back to Cancel.)
  useEffect(() => cancelRef.current?.focus(), [])

  // The parent passes a fresh onClose every render; keep the latest in a ref so
  // the listener is attached once instead of being re-attached each time.
  const latest = useRef({ busy, onClose })
  useEffect(() => {
    latest.current = { busy, onClose }
  })
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !latest.current.busy) latest.current.onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const remove = async () => {
    setBusy(true)
    const result = await removeSchool()
    setBusy(false)
    if (!result.removed) {
      setPending(result.pending)
      setError(fill(t.remove.stillPending, { count: result.pending }))
    }
    // On success the school is gone and the whole menu, this dialog included, unmounts.
  }

  const syncFirst = async () => {
    setBusy(true)
    setError(null)
    try {
      await sync.mutateAsync()
    } catch {
      setBusy(false)
      setError(t.remove.syncFailed)
      return
    }
    await remove()
  }

  const hasPending = pending !== null && pending > 0

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="remove-school-title"
        className="w-full max-w-md space-y-4 rounded-xl bg-white p-5 shadow-xl"
      >
        <h2 id="remove-school-title" className="text-lg font-semibold">
          {hasPending ? t.remove.pendingTitle : t.remove.title}
        </h2>
        <p className="text-slate-700">
          {hasPending ? fill(t.remove.pendingBody, { count: pending }) : t.remove.body}
        </p>
        {error && <Message tone="error">{error}</Message>}
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button ref={cancelRef} variant="secondary" onClick={onClose} disabled={busy}>
            {t.remove.cancel}
          </Button>
          {hasPending ? (
            <Button busy={busy} busyLabel={t.remove.syncing} onClick={syncFirst}>
              {t.remove.syncFirst}
            </Button>
          ) : (
            <Button variant="danger" busy={busy} disabled={pending === null} onClick={remove}>
              {t.remove.confirm}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

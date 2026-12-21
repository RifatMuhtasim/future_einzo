import { useMutationState } from '@tanstack/react-query'

import { useStrings } from '../i18n'
import { SYNC_MUTATION_KEY, useLastPulledAt, useOutboxCount, useSyncAll } from '../sync/useSync'

export function SyncBar() {
  const t = useStrings()
  const { data: outboxCount } = useOutboxCount()
  const { data: lastPulledAt } = useLastPulledAt()
  const syncAll = useSyncAll()
  // Also reflects the sync that starts right after sign-in, which another component ran.
  const latest = useMutationState({
    filters: { mutationKey: SYNC_MUTATION_KEY },
    select: (mutation) => mutation.state.status,
  }).at(-1)
  const syncing = latest === 'pending'

  return (
    <div className="flex flex-wrap items-center gap-3 border-b bg-slate-50 px-4 py-2 text-xs text-slate-600">
      <span>
        {t.sync.queued}: {outboxCount ?? 0}
      </span>
      <span>
        {t.sync.lastPull}: {lastPulledAt ? new Date(lastPulledAt).toLocaleTimeString() : t.sync.never}
      </span>
      <button
        type="button"
        onClick={() => syncAll.mutate()}
        disabled={syncing}
        className="min-h-9 rounded bg-teal-700 px-3 py-1 text-white disabled:opacity-50"
      >
        {syncing ? t.sync.syncing : t.sync.syncNow}
      </button>
      {latest === 'error' && <span className="text-red-600">{t.sync.failed}</span>}
    </div>
  )
}

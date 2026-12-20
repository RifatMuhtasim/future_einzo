import { useLastPulledAt, useOutboxCount, useSyncAll } from '../sync/useSync'

export function SyncBar() {
  const { data: outboxCount } = useOutboxCount()
  const { data: lastPulledAt } = useLastPulledAt()
  const syncAll = useSyncAll()

  return (
    <div className="flex items-center gap-3 border-b bg-slate-50 px-4 py-2 text-xs text-slate-600">
      <span>Queued: {outboxCount ?? 0}</span>
      <span>Last pull: {lastPulledAt ? new Date(lastPulledAt).toLocaleTimeString() : 'never'}</span>
      <button
        type="button"
        onClick={() => syncAll.mutate()}
        disabled={syncAll.isPending}
        className="rounded bg-teal-700 px-2 py-1 text-white disabled:opacity-50"
      >
        {syncAll.isPending ? 'Syncing…' : 'Sync now'}
      </button>
      {syncAll.isError && <span className="text-red-600">Sync failed</span>}
    </div>
  )
}

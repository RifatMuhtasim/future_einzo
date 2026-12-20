import { useLiveQuery } from 'dexie-react-hooks'

import { db } from '../db'

export function ActivitySheetsPage() {
  const sheets = useLiveQuery(
    () => db.activitySheets.filter((sheet) => !sheet.isDeleted).toArray(),
    [],
  )

  return (
    <section>
      <h2 className="text-xl font-semibold">Activity Sheets</h2>
      <p className="mt-1 text-sm text-slate-500">Placeholder — sheet library goes here.</p>
      <ul className="mt-4 space-y-1 text-sm">
        {sheets?.map((sheet) => <li key={sheet.id}>{sheet.title}</li>)}
      </ul>
      {sheets?.length === 0 && (
        <p className="mt-4 text-sm text-slate-400">No activity sheets synced yet.</p>
      )}
    </section>
  )
}

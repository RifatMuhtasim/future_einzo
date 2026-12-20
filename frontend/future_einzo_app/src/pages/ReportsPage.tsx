import { useLiveQuery } from 'dexie-react-hooks'

import { db } from '../db'

export function ReportsPage() {
  const reports = useLiveQuery(
    () => db.reports.filter((report) => !report.isDeleted).toArray(),
    [],
  )

  return (
    <section>
      <h2 className="text-xl font-semibold">Reports</h2>
      <p className="mt-1 text-sm text-slate-500">Placeholder — progress reports go here.</p>
      <ul className="mt-4 space-y-1 text-sm">
        {reports?.map((report) => (
          <li key={report.id}>
            {report.student} — {report.periodStart} to {report.periodEnd}
          </li>
        ))}
      </ul>
      {reports?.length === 0 && (
        <p className="mt-4 text-sm text-slate-400">No reports synced yet.</p>
      )}
    </section>
  )
}

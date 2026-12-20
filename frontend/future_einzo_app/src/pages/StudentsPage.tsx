import { useLiveQuery } from 'dexie-react-hooks'

import { db } from '../db'

export function StudentsPage() {
  const students = useLiveQuery(() => db.students.filter((s) => !s.isDeleted).toArray(), [])

  return (
    <section>
      <h2 className="text-xl font-semibold">Students</h2>
      <p className="mt-1 text-sm text-slate-500">Placeholder — roster UI goes here.</p>
      <ul className="mt-4 space-y-1 text-sm">
        {students?.map((student) => <li key={student.id}>{student.fullName}</li>)}
      </ul>
      {students?.length === 0 && (
        <p className="mt-4 text-sm text-slate-400">No students synced yet.</p>
      )}
    </section>
  )
}

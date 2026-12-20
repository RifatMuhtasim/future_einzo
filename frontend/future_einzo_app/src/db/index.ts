import Dexie, { type EntityTable } from 'dexie'

import type {
  ActivitySheet,
  Answer,
  OutboxEntry,
  Report,
  Skill,
  Student,
  SyncMeta,
} from './types'

const db = new Dexie('future_einzo') as Dexie & {
  students: EntityTable<Student, 'id'>
  skills: EntityTable<Skill, 'id'>
  activitySheets: EntityTable<ActivitySheet, 'id'>
  answers: EntityTable<Answer, 'id'>
  reports: EntityTable<Report, 'id'>
  outbox: EntityTable<OutboxEntry, 'localId'>
  syncMeta: EntityTable<SyncMeta, 'key'>
}

// `isDeleted` is deliberately not indexed: IndexedDB rejects booleans as keys,
// so `.where('isDeleted')` throws DataError. Filter on it instead.
// `updatedAt` holds an ISO-8601 string, which sorts correctly as a key.
db.version(1).stores({
  students: 'id, fullName, school, teacher, updatedAt, isDeleted',
  skills: 'id, name, subject, updatedAt, isDeleted',
  activitySheets: 'id, title, subject, updatedAt, isDeleted',
  answers: 'id, activitySheet, student, updatedAt, isDeleted',
  reports: 'id, student, updatedAt, isDeleted',
  outbox: '++localId, model, recordId, queuedAt',
  syncMeta: 'key',
})

db.version(2).stores({
  students: 'id, fullName, school, teacher, updatedAt',
  skills: 'id, name, subject, updatedAt',
  activitySheets: 'id, title, subject, updatedAt',
  answers: 'id, activitySheet, student, updatedAt',
  reports: 'id, student, updatedAt',
  outbox: '++localId, model, recordId, queuedAt',
  syncMeta: 'key',
})

// Version 3: students gain the portal profile fields. Only the indexed ones are
// listed (the non-indexed fields -- photo, bloodGroup -- need no schema entry);
// the other tables are unchanged. Version 2 is left as it shipped.
db.version(3).stores({
  students:
    'id, fullName, school, teacher, parent, requestedClass, admissionStatus, updatedAt',
  skills: 'id, name, subject, updatedAt',
  activitySheets: 'id, title, subject, updatedAt',
  answers: 'id, activitySheet, student, updatedAt',
  reports: 'id, student, updatedAt',
  outbox: '++localId, model, recordId, queuedAt',
  syncMeta: 'key',
})

export { db }
export * from './types'

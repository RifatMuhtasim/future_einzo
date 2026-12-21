import type { ReactNode } from 'react'

import { cx } from './cx'

export interface Column<Row> {
  key: string
  header: ReactNode
  /** Plain-text label shown beside the value when the row collapses to a card on phones. */
  label?: string
  cell: (row: Row) => ReactNode
  /** The row's title on phones: shown full width, without a label. */
  primary?: boolean
  align?: 'left' | 'right'
  className?: string
}

/** A real <table> on tablets and up; below 640px each row becomes a labelled
 * card (CSS in index.css), so nothing scrolls sideways on a phone. */
export function Table<Row>({
  columns,
  rows,
  rowKey,
  caption,
}: {
  columns: Column<Row>[]
  rows: Row[]
  rowKey: (row: Row) => string
  caption?: string
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-xs">
      <table className="rtable w-full text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="border-b border-line bg-surface-muted/60">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cx(
                  'px-4 py-3 text-xs font-semibold tracking-wide text-ink-subtle uppercase',
                  column.align === 'right' && 'text-right',
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={rowKey(row)} className="transition-colors hover:bg-surface-muted/50">
              {columns.map((column) => (
                <td
                  key={column.key}
                  data-label={column.primary ? undefined : (column.label ?? (typeof column.header === 'string' ? column.header : undefined))}
                  data-primary={column.primary || undefined}
                  className={cx('px-4 py-3 align-middle', column.align === 'right' && 'text-right', column.className)}
                >
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

import type { ReactNode } from 'react'
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react'

import { Button } from '../../components/ui'
import { useI18n } from '../../i18n/I18nContext'

/** Edits a short list (programs, FAQ, notices, ...): add, remove and reorder,
 * with a cap that matches the server's limit. */
export function ListEditor<T>({
  items,
  onChange,
  max,
  newItem,
  addLabel,
  itemLabel,
  render,
}: {
  items: T[]
  onChange: (items: T[]) => void
  max: number
  newItem: () => T
  addLabel: string
  itemLabel?: (index: number) => string
  render: (item: T, update: (item: T) => void, index: number) => ReactNode
}) {
  const { t, f } = useI18n()
  const move = (from: number, to: number) => {
    const next = [...items]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    onChange(next)
  }
  const label = (index: number) => itemLabel?.(index) ?? f(t.editor.item, { n: index + 1 })
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <fieldset key={index} className="rounded-xl border border-line bg-surface-muted/50 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <legend className="text-sm font-semibold text-ink-muted">{label(index)}</legend>
            <div className="flex gap-1">
              <IconAction label={`${t.common.moveUp}: ${label(index)}`} disabled={index === 0} onClick={() => move(index, index - 1)}>
                <ArrowUp size={16} />
              </IconAction>
              <IconAction label={`${t.common.moveDown}: ${label(index)}`} disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>
                <ArrowDown size={16} />
              </IconAction>
              <IconAction label={`${t.common.remove}: ${label(index)}`} danger onClick={() => onChange(items.filter((_, i) => i !== index))}>
                <Trash2 size={16} />
              </IconAction>
            </div>
          </div>
          <div className="space-y-3">{render(item, (value) => onChange(items.map((old, i) => (i === index ? value : old))), index)}</div>
        </fieldset>
      ))}
      {items.length < max && (
        <Button variant="secondary" size="sm" icon={<Plus size={16} aria-hidden />} onClick={() => onChange([...items, newItem()])}>
          {addLabel}
        </Button>
      )}
    </div>
  )
}

function IconAction({ label, onClick, disabled, danger, children }: { label: string; onClick: () => void; disabled?: boolean; danger?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-lg text-ink-subtle hover:bg-surface disabled:opacity-30 ${danger ? 'hover:text-danger-700' : 'hover:text-ink'}`}
    >
      <span aria-hidden>{children}</span>
    </button>
  )
}

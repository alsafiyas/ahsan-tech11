import { useMemo, useState } from 'react'
import { Download, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { Modal } from './Modal'
import { useI18n } from '../i18n'
import type { Row } from '../store'

export interface Column {
  key: string
  label: string
  type?: 'text' | 'number' | 'select' | 'badge' | 'date'
  options?: string[]
  /** color mapping for badge columns */
  colors?: Record<string, string>
}

interface Props {
  columns: Column[]
  rows: Row[]
  onAdd: (row: Row) => void
  onUpdate: (id: string | number, row: Row) => void
  onRemove: (id: string | number) => void
}

const defaultBadge = 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'

function emptyDraft(columns: Column[]): Row {
  const d: Row = {}
  for (const c of columns) d[c.key] = c.type === 'number' ? 0 : c.options?.[0] ?? ''
  return d
}

export function DataTable({ columns, rows, onAdd, onUpdate, onRemove }: Props) {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | number | null>(null)
  const [draft, setDraft] = useState<Row>(() => emptyDraft(columns))

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r) =>
      columns.some((c) => String(r[c.key] ?? '').toLowerCase().includes(q)),
    )
  }, [rows, query, columns])

  const openAdd = () => {
    setEditId(null)
    setDraft(emptyDraft(columns))
    setOpen(true)
  }

  const openEdit = (row: Row) => {
    setEditId(row.id as string | number)
    setDraft({ ...row })
    setOpen(true)
  }

  const submit = () => {
    if (editId != null) onUpdate(editId, draft)
    else onAdd(draft)
    setOpen(false)
  }

  const exportCsv = () => {
    const header = columns.map((c) => c.label).join(',')
    const body = filtered
      .map((r) => columns.map((c) => `"${String(r[c.key] ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([`${header}\n${body}`], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'export.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-xs">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            className="input pl-9"
            placeholder={t('common.search')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-outline" onClick={exportCsv}>
            <Download size={16} /> {t('common.export')}
          </button>
          <button className="btn-primary" onClick={openAdd}>
            <Plus size={16} /> {t('common.add')}
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                {columns.map((c) => (
                  <th key={c.key} className="whitespace-nowrap px-4 py-3 font-semibold">
                    {c.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-semibold">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="px-4 py-10 text-center text-slate-400"
                  >
                    {t('common.noData')}
                  </td>
                </tr>
              )}
              {filtered.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
                >
                  {columns.map((c) => (
                    <td key={c.key} className="whitespace-nowrap px-4 py-3">
                      {c.type === 'badge' ? (
                        <span
                          className={`badge ${c.colors?.[String(r[c.key])] ?? defaultBadge}`}
                        >
                          {r[c.key]}
                        </span>
                      ) : (
                        String(r[c.key] ?? '')
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button className="btn-ghost !px-2" onClick={() => openEdit(r)}>
                        <Pencil size={15} />
                      </button>
                      <button
                        className="btn-ghost !px-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"
                        onClick={() => {
                          if (confirm(t('common.confirmDelete')))
                            onRemove(r.id as string | number)
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-500 dark:border-slate-800">
          {t('common.total')}: {filtered.length}
        </div>
      </div>

      <Modal
        open={open}
        title={editId != null ? t('common.edit') : t('common.add')}
        onClose={() => setOpen(false)}
      >
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
        >
          {columns.map((c) => (
            <div key={c.key}>
              <label className="mb-1 block text-sm font-medium text-slate-600 dark:text-slate-300">
                {c.label}
              </label>
              {c.type === 'select' || c.type === 'badge' ? (
                <select
                  className="input"
                  value={String(draft[c.key] ?? '')}
                  onChange={(e) => setDraft({ ...draft, [c.key]: e.target.value })}
                >
                  {(c.options ?? []).map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="input"
                  type={c.type === 'number' ? 'number' : c.type === 'date' ? 'date' : 'text'}
                  value={String(draft[c.key] ?? '')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      [c.key]: c.type === 'number' ? Number(e.target.value) : e.target.value,
                    })
                  }
                />
              )}
            </div>
          ))}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn-outline" onClick={() => setOpen(false)}>
              {t('common.cancel')}
            </button>
            <button type="submit" className="btn-primary">
              {t('common.save')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

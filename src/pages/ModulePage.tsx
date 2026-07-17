import { useParams } from 'react-router-dom'
import { Construction } from 'lucide-react'
import { findGroup, findItem } from '../modules'
import { getCrud } from '../crud'
import { useCollection } from '../store'
import { DataTable } from '../components/DataTable'
import { useI18n } from '../i18n'

function Crud({ groupId, itemId }: { groupId: string; itemId: string }) {
  const config = getCrud(groupId, itemId)!
  const { rows, add, update, remove } = useCollection(`${groupId}.${itemId}`, config.seed)
  return (
    <DataTable
      columns={config.columns}
      rows={rows}
      onAdd={add}
      onUpdate={update}
      onRemove={remove}
    />
  )
}

function Placeholder() {
  const { t } = useI18n()
  return (
    <div className="card flex flex-col items-center justify-center gap-3 p-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300">
        <Construction size={26} />
      </div>
      <h3 className="text-lg font-semibold">{t('module.placeholder.title')}</h3>
      <p className="max-w-md text-sm text-slate-500">{t('module.placeholder.desc')}</p>
    </div>
  )
}

export function ModulePage() {
  const { groupId = '', itemId = '' } = useParams()
  const { t } = useI18n()
  const group = findGroup(groupId)
  const item = findItem(groupId, itemId)
  const hasCrud = !!getCrud(groupId, itemId)

  if (!group || !item) {
    return <div className="card p-8 text-center text-slate-500">404 — not found</div>
  }

  const Icon = group.icon

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
          <Icon size={22} />
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-400">{t(group.titleKey)}</div>
          <h1 className="text-xl font-bold">{item.label}</h1>
        </div>
      </div>

      {hasCrud ? <Crud groupId={groupId} itemId={itemId} /> : <Placeholder />}
    </div>
  )
}

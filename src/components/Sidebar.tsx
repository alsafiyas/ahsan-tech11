import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, LayoutDashboard, X } from 'lucide-react'
import { MODULES } from '../modules'
import { getCrud } from '../crud'
import { useI18n } from '../i18n'

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const { t } = useI18n()
  const location = useLocation()
  const activeGroup = location.pathname.split('/')[2]
  const [openGroup, setOpenGroup] = useState<string | null>(activeGroup ?? 'security')

  return (
    <div className="flex h-full flex-col bg-white dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 dark:border-slate-800">
        <Link to="/app" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 font-bold text-white">
            E
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold">{t('app.name')}</div>
            <div className="text-[11px] text-slate-400">{t('app.tagline')}</div>
          </div>
        </Link>
        {onClose && (
          <button className="btn-ghost !px-2 lg:hidden" onClick={onClose}>
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <Link
          to="/app"
          onClick={onClose}
          className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
            location.pathname === '/app'
              ? 'bg-brand-600 text-white'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <LayoutDashboard size={18} />
          {t('nav.dashboard')}
        </Link>

        {MODULES.map((group) => {
          const Icon = group.icon
          const isOpen = openGroup === group.id
          return (
            <div key={group.id} className="mb-0.5">
              <button
                onClick={() => setOpenGroup(isOpen ? null : group.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                  activeGroup === group.id
                    ? 'text-brand-700 dark:text-brand-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon size={18} />
                <span className="flex-1 text-left">{t(group.titleKey)}</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="ml-4 mt-0.5 space-y-0.5 border-l border-slate-200 pl-2 dark:border-slate-800">
                  {group.items.map((item) => {
                    const to = `/app/${group.id}/${item.id}`
                    const active = location.pathname === to
                    const implemented = !!getCrud(group.id, item.id)
                    return (
                      <Link
                        key={item.id}
                        to={to}
                        onClick={onClose}
                        className={`flex items-center justify-between rounded-md px-3 py-1.5 text-[13px] ${
                          active
                            ? 'bg-brand-50 font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        <span>{item.label}</span>
                        {implemented && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        )}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}

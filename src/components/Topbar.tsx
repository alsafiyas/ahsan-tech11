import { useState } from 'react'
import { Bell, LogOut, Menu, Moon, Search, Sun } from 'lucide-react'
import { useTheme } from '../theme'
import { useAuth } from '../auth'
import { LANGS, useI18n, type Lang } from '../i18n'

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { theme, toggle } = useTheme()
  const { user, logout } = useAuth()
  const { t, lang, setLang } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <button className="btn-ghost !px-2 lg:hidden" onClick={onMenu}>
        <Menu size={20} />
      </button>

      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input className="input pl-9" placeholder={t('nav.search')} />
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <select
          className="input !w-auto !py-1.5 text-sm"
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          aria-label="Language"
        >
          {LANGS.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>

        <button className="btn-ghost !px-2" onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className="btn-ghost relative !px-2" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="relative">
          <button
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
              {user?.name?.[0]?.toUpperCase() ?? 'A'}
            </div>
            <div className="hidden text-left leading-tight sm:block">
              <div className="text-sm font-medium">{user?.name}</div>
              <div className="text-[11px] text-slate-400">{user?.role}</div>
            </div>
          </button>
          {menuOpen && (
            <div className="card absolute right-0 mt-2 w-44 p-1">
              <button
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30"
                onClick={logout}
              >
                <LogOut size={16} /> {t('nav.logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

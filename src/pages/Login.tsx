import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail, ShieldCheck } from 'lucide-react'
import { useAuth } from '../auth'
import { LANGS, useI18n, type Lang } from '../i18n'

export function Login() {
  const { login } = useAuth()
  const { t, lang, setLang } = useI18n()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@company.uz')
  const [password, setPassword] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    login(email || 'admin@company.uz', password)
    navigate('/app')
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-brand-600 p-10 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl font-bold">
            E
          </div>
          <div className="text-lg font-bold">{t('app.name')}</div>
        </div>
        <div>
          <h1 className="max-w-md text-4xl font-extrabold leading-tight">
            {t('app.tagline')}
          </h1>
          <p className="mt-4 max-w-md text-brand-100">
            Security, HR, Sales, CRM, Warehouse, Finance, Analytics & AI — 25+ modules in one
            platform.
          </p>
          <div className="mt-8 flex items-center gap-2 text-sm text-brand-100">
            <ShieldCheck size={18} /> Role-based access · Multi-branch · UZ / RU / EN
          </div>
        </div>
        <div className="text-sm text-brand-200">© 2026 ERP System</div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex justify-end">
            <select
              className="input !w-auto !py-1.5 text-sm"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <h2 className="text-2xl font-bold">{t('auth.title')}</h2>
          <p className="mt-1 text-sm text-slate-500">{t('auth.subtitle')}</p>

          <form className="mt-6 space-y-4" onSubmit={submit}>
            <div>
              <label className="mb-1 block text-sm font-medium">{t('auth.email')}</label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  className="input pl-9"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">{t('auth.password')}</label>
              <div className="relative">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  className="input pl-9"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-500">
              <input type="checkbox" className="rounded border-slate-300" defaultChecked />
              {t('auth.remember')}
            </label>
            <button type="submit" className="btn-primary w-full">
              {t('auth.login')}
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-slate-400">{t('auth.hint')}</p>
        </div>
      </div>
    </div>
  )
}

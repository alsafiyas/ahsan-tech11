import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export interface User {
  name: string
  email: string
  role: string
}

interface AuthCtx {
  user: User | null
  login: (email: string, password: string) => void
  logout: () => void
}

const Ctx = createContext<AuthCtx | null>(null)

const STORAGE_KEY = 'erp-user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  })

  const value = useMemo<AuthCtx>(
    () => ({
      user,
      login: (email: string) => {
        const name = email.split('@')[0] || 'Admin'
        const u: User = {
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email,
          role: 'Administrator',
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
        setUser(u)
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEY)
        setUser(null)
      },
    }),
    [user],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

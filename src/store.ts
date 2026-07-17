import { useCallback, useEffect, useState } from 'react'

export type Row = Record<string, string | number>

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

/**
 * Generic localStorage-backed collection hook powering the fully-implemented
 * CRUD modules. Each collection is keyed by `erp:<name>` and seeded once.
 */
export function useCollection(name: string, seed: Row[]) {
  const key = `erp:${name}`
  const [rows, setRows] = useState<Row[]>(() => read<Row[]>(key, seed))

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(rows))
  }, [key, rows])

  const add = useCallback((row: Row) => {
    setRows((prev) => [{ ...row, id: Date.now() }, ...prev])
  }, [])

  const update = useCallback((id: string | number, row: Row) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...row, id } : r)))
  }, [])

  const remove = useCallback((id: string | number) => {
    setRows((prev) => prev.filter((r) => r.id !== id))
  }, [])

  return { rows, add, update, remove }
}

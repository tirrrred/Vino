'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import type { Store } from '@/types/wine'

interface Props {
  stores: Store[]
}

export default function StoreSelector({ stores }: Props) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [isPending, startTransition] = useTransition()

  const filtered = query.trim()
    ? stores.filter(
        (s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.streetCity?.toLowerCase().includes(query.toLowerCase())
      )
    : stores

  function handleSelect(store: Store) {
    startTransition(() => {
      router.push(`/stores/${encodeURIComponent(store.name)}`)
    })
  }

  return (
    <div className="w-full max-w-lg">
      <input
        type="search"
        placeholder="Søk etter butikk eller by..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base shadow-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
      />
      {query.trim() && (
        <ul className="mt-2 max-h-72 overflow-y-auto rounded-xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
          {filtered.length === 0 ? (
            <li className="px-4 py-3 text-sm text-zinc-500">Ingen butikker funnet</li>
          ) : (
            filtered.slice(0, 20).map((store) => (
              <li key={store.name}>
                <button
                  onClick={() => handleSelect(store)}
                  disabled={isPending}
                  className="flex w-full flex-col px-4 py-3 text-left hover:bg-zinc-50 disabled:opacity-50 dark:hover:bg-zinc-700"
                >
                  <span className="font-medium text-zinc-900 dark:text-white">{store.name}</span>
                  <span className="text-sm text-zinc-500">
                    {store.streetAddress}, {store.streetCity}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}

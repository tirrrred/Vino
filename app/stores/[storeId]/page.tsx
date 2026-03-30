import { getProductsByStore } from '@/lib/vinmonopolet'
import WineList from '@/components/WineList'
import Link from 'next/link'

interface Props {
  params: Promise<{ storeId: string }>
  searchParams: Promise<{ page?: string; category?: string }>
}

export async function generateMetadata({ params }: Props) {
  const { storeId } = await params
  const name = decodeURIComponent(storeId)
  return { title: `${name} — Vino` }
}

export default async function StorePage({ params, searchParams }: Props) {
  const { storeId } = await params
  const { page: pageParam, category } = await searchParams
  const storeName = decodeURIComponent(storeId)
  const page = parseInt(pageParam ?? '1', 10)

  let wines: import('@/types/wine').Wine[] = []
  let pagination = { hasNext: false, totalResults: 0 }
  let error = false

  try {
    const result = await getProductsByStore(storeName, { page, limit: 24 })
    wines = result.wines
    pagination = result.pagination
  } catch {
    error = true
  }

  const filtered = category
    ? wines.filter(
        (w) =>
          w.mainCategory?.name?.toLowerCase().includes(category.toLowerCase()) ||
          w.mainSubCategory?.name?.toLowerCase().includes(category.toLowerCase())
      )
    : wines

  const categories = Array.from(
    new Set(wines.map((w) => w.mainCategory?.name).filter(Boolean))
  ) as string[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
        <Link href="/" className="hover:text-rose-700">
          Hjem
        </Link>
        <span>/</span>
        <span className="text-zinc-900 dark:text-white">{storeName}</span>
      </div>

      <h1 className="mb-1 text-2xl font-bold text-zinc-900 dark:text-white">{storeName}</h1>
      <p className="mb-6 text-sm text-zinc-500">
        {pagination.totalResults > 0
          ? `${pagination.totalResults} viner på lager`
          : 'Laster viner...'}
      </p>

      {error && (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
          Kunne ikke hente viner. Prøv igjen.
        </div>
      )}

      {categories.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          <CategoryChip label="Alle" href={`/stores/${storeId}`} active={!category} />
          {categories.map((cat) => (
            <CategoryChip
              key={cat}
              label={cat}
              href={`/stores/${storeId}?category=${encodeURIComponent(cat)}`}
              active={category === cat}
            />
          ))}
        </div>
      )}

      <WineList wines={filtered} totalResults={pagination.totalResults} />

      {(page > 1 || pagination.hasNext) && (
        <div className="mt-8 flex justify-center gap-4">
          {page > 1 && (
            <Link
              href={`/stores/${storeId}?page=${page - 1}${category ? `&category=${encodeURIComponent(category)}` : ''}`}
              className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800"
            >
              ← Forrige
            </Link>
          )}
          {pagination.hasNext && (
            <Link
              href={`/stores/${storeId}?page=${page + 1}${category ? `&category=${encodeURIComponent(category)}` : ''}`}
              className="rounded-full bg-rose-700 px-5 py-2 text-sm font-medium text-white hover:bg-rose-800"
            >
              Neste →
            </Link>
          )}
        </div>
      )}
    </div>
  )
}

function CategoryChip({
  label,
  href,
  active,
}: {
  label: string
  href: string
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        active
          ? 'bg-rose-700 text-white'
          : 'border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800'
      }`}
    >
      {label}
    </Link>
  )
}

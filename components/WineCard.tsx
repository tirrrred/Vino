import Link from 'next/link'
import Image from 'next/image'
import type { Wine } from '@/types/wine'

interface Props {
  wine: Wine
}

function formatPrice(price: number | null): string {
  if (price === null) return '–'
  return `${price.toFixed(0)} kr`
}

function getImageUrl(wine: Wine): string | null {
  if (!wine.images || wine.images.length === 0) return null
  const medium = wine.images.find((img) => img.format === 'medium')
  return medium?.url ?? wine.images[0]?.url ?? null
}

export default function WineCard({ wine }: Props) {
  const imageUrl = getImageUrl(wine)
  const category =
    wine.mainSubCategory?.name ?? wine.mainCategory?.name ?? wine.productType ?? 'Vin'

  return (
    <Link
      href={`/wines/${wine.code}`}
      className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-rose-300 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-rose-500"
    >
      <div className="relative mx-auto mb-3 h-32 w-20 flex-shrink-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={wine.name}
            fill
            sizes="80px"
            className="object-contain"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-lg bg-zinc-100 text-3xl dark:bg-zinc-700">
            🍷
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <p className="text-xs text-zinc-400">{category}</p>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-900 group-hover:text-rose-700 dark:text-white dark:group-hover:text-rose-400">
          {wine.name}
        </h3>
        {wine.mainProducer && (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{wine.mainProducer}</p>
        )}
        {wine.mainCountry && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500">{wine.mainCountry}</p>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-700">
        <span className="text-base font-bold text-zinc-900 dark:text-white">
          {formatPrice(wine.price)}
        </span>
        <span className="text-xs text-zinc-400">
          {wine.containerSize ? `${wine.containerSize * 100} cl` : ''}
          {wine.abv ? ` · ${wine.abv}%` : ''}
        </span>
      </div>
    </Link>
  )
}

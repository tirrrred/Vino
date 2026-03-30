import Image from 'next/image'
import Link from 'next/link'
import { getProduct } from '@/lib/vinmonopolet'
import { getTaxFreePrice } from '@/lib/taxfree'
import PriceComparison from '@/components/PriceComparison'

interface Props {
  params: Promise<{ productId: string }>
}

export async function generateMetadata({ params }: Props) {
  const { productId } = await params
  try {
    const wine = await getProduct(productId)
    return { title: `${wine.name} — Vino` }
  } catch {
    return { title: 'Vin — Vino' }
  }
}

export default async function WinePage({ params }: Props) {
  const { productId } = await params

  let wine = null
  try {
    wine = await getProduct(productId)
  } catch {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-4xl">😕</p>
        <p className="mt-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
          Vinen ble ikke funnet
        </p>
        <Link href="/" className="mt-4 inline-block text-sm text-rose-700 hover:underline">
          Tilbake til hjem
        </Link>
      </div>
    )
  }

  const taxFreeResult =
    wine.price !== null
      ? await getTaxFreePrice(wine.name, wine.mainProducer ?? null)
      : null

  const imageUrl =
    wine.images?.find((img) => img.format === 'medium')?.url ??
    wine.images?.[0]?.url ??
    null

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
        <Link href="/" className="hover:text-rose-700">
          Hjem
        </Link>
        <span>/</span>
        <span className="text-zinc-900 dark:text-white">{wine.name}</span>
      </div>

      <div className="grid gap-8 md:grid-cols-[200px_1fr]">
        {/* Image */}
        <div className="flex justify-center">
          <div className="relative h-64 w-40">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={wine.name}
                fill
                sizes="160px"
                className="object-contain"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-zinc-100 text-6xl dark:bg-zinc-800">
                🍷
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <div>
            {wine.mainCategory?.name && (
              <p className="mb-1 text-sm font-medium uppercase tracking-wide text-rose-600">
                {wine.mainSubCategory?.name ?? wine.mainCategory.name}
              </p>
            )}
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">{wine.name}</h1>
            {wine.mainProducer && (
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">{wine.mainProducer}</p>
            )}
            {wine.mainCountry && (
              <p className="text-sm text-zinc-400">
                {wine.mainCountry}
                {wine.district ? ` · ${wine.district}` : ''}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {wine.price !== null && (
              <Chip label={`${wine.price} kr`} />
            )}
            {wine.containerSize !== null && (
              <Chip label={`${(wine.containerSize * 100).toFixed(0)} cl`} />
            )}
            {wine.abv !== null && <Chip label={`${wine.abv}% alk`} />}
            {wine.vintage && <Chip label={`Årgang ${wine.vintage}`} />}
            {wine.eco && <Chip label="Økologisk" color="green" />}
            {wine.bioDynamic && <Chip label="Biodynamisk" color="green" />}
            {wine.kosher && <Chip label="Kosher" />}
            {wine.fairTrade && <Chip label="Fairtrade" color="green" />}
          </div>

          {wine.price !== null && (
            <PriceComparison
              vinmonopoletPrice={wine.price}
              taxFreeResult={taxFreeResult}
            />
          )}
        </div>
      </div>

      {/* Tasting notes */}
      {(wine.color || wine.aroma || wine.taste) && (
        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-4 font-semibold text-zinc-900 dark:text-white">Smaksnotater</h2>
          <dl className="grid gap-3 text-sm sm:grid-cols-3">
            {wine.color && (
              <div>
                <dt className="font-medium text-zinc-500">Farge</dt>
                <dd className="text-zinc-800 dark:text-zinc-200">{wine.color}</dd>
              </div>
            )}
            {wine.aroma && (
              <div>
                <dt className="font-medium text-zinc-500">Aroma</dt>
                <dd className="text-zinc-800 dark:text-zinc-200">{wine.aroma}</dd>
              </div>
            )}
            {wine.taste && (
              <div>
                <dt className="font-medium text-zinc-500">Smak</dt>
                <dd className="text-zinc-800 dark:text-zinc-200">{wine.taste}</dd>
              </div>
            )}
          </dl>
        </section>
      )}

      {/* Food pairing */}
      {wine.foodPairing && wine.foodPairing.length > 0 && (
        <section className="mt-4 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-3 font-semibold text-zinc-900 dark:text-white">Passer til</h2>
          <div className="flex flex-wrap gap-2">
            {wine.foodPairing.map((f) => (
              <span
                key={f.name}
                className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
              >
                {f.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {wine.url && (
        <a
          href={wine.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm text-rose-700 hover:underline dark:text-rose-400"
        >
          Se på Vinmonopolet.no →
        </a>
      )}
    </div>
  )
}

function Chip({
  label,
  color = 'default',
}: {
  label: string
  color?: 'default' | 'green'
}) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${
        color === 'green'
          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
          : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300'
      }`}
    >
      {label}
    </span>
  )
}

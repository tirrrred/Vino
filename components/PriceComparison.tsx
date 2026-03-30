import type { TaxFreeProduct } from '@/types/wine'

interface Props {
  vinmonopoletPrice: number
  taxFreeResult: { price: number; product: TaxFreeProduct } | null
}

export default function PriceComparison({ vinmonopoletPrice, taxFreeResult }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
      <h2 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
        Prissammenligning
      </h2>
      <div className="flex flex-col gap-3">
        <PriceLine
          label="Vinmonopolet"
          price={vinmonopoletPrice}
          highlight={taxFreeResult === null || vinmonopoletPrice <= taxFreeResult.price}
        />
        {taxFreeResult ? (
          <>
            <PriceLine
              label="Oslo Airport Tax Free"
              price={taxFreeResult.price}
              highlight={taxFreeResult.price < vinmonopoletPrice}
              href={taxFreeResult.product.url}
            />
            <div className="mt-1 rounded-lg bg-zinc-50 px-4 py-3 dark:bg-zinc-700">
              {taxFreeResult.price < vinmonopoletPrice ? (
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  Du sparer{' '}
                  <span className="font-bold">
                    {(vinmonopoletPrice - taxFreeResult.price).toFixed(0)} kr
                  </span>{' '}
                  på tax free ✈️
                </p>
              ) : (
                <p className="text-sm font-medium text-zinc-500">
                  Vinmonopolet er billigst i dette tilfellet.
                </p>
              )}
            </div>
          </>
        ) : (
          <p className="rounded-lg bg-zinc-50 px-4 py-3 text-sm text-zinc-400 dark:bg-zinc-700">
            Ingen tax free-pris funnet for denne vinen.
          </p>
        )}
      </div>
    </div>
  )
}

function PriceLine({
  label,
  price,
  highlight,
  href,
}: {
  label: string
  price: number
  highlight: boolean
  href?: string
}) {
  const content = (
    <div
      className={`flex items-center justify-between rounded-lg px-4 py-3 ${
        highlight
          ? 'bg-rose-50 dark:bg-rose-900/20'
          : 'bg-zinc-50 dark:bg-zinc-700'
      }`}
    >
      <span className="text-sm text-zinc-700 dark:text-zinc-300">{label}</span>
      <span className={`font-bold ${highlight ? 'text-rose-700 dark:text-rose-400' : 'text-zinc-900 dark:text-white'}`}>
        {price.toFixed(0)} kr
      </span>
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
        {content}
      </a>
    )
  }
  return content
}

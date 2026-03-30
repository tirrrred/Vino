import WineCard from './WineCard'
import type { Wine } from '@/types/wine'

interface Props {
  wines: Wine[]
  totalResults?: number
}

export default function WineList({ wines, totalResults }: Props) {
  if (wines.length === 0) {
    return (
      <div className="py-16 text-center text-zinc-500">
        <p className="text-4xl">🍾</p>
        <p className="mt-2 text-lg font-medium">Ingen viner funnet</p>
        <p className="text-sm">Prøv en annen butikk eller søk.</p>
      </div>
    )
  }

  return (
    <div>
      {totalResults !== undefined && (
        <p className="mb-4 text-sm text-zinc-500">
          Viser {wines.length} av {totalResults} viner
        </p>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {wines.map((wine) => (
          <WineCard key={wine.code} wine={wine} />
        ))}
      </div>
    </div>
  )
}

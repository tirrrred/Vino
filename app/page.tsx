import { getStores } from '@/lib/vinmonopolet'
import StoreSelector from '@/components/StoreSelector'

export default async function Home() {
  let stores: import('@/types/wine').Store[] = []
  try {
    stores = await getStores()
  } catch {
    // Vinmonopolet API unavailable — show empty selector
  }

  return (
    <div className="flex flex-col items-center justify-center px-4 py-20">
      <div className="mb-2 text-5xl">🍷</div>
      <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-white">Vino</h1>
      <p className="mb-10 max-w-md text-center text-zinc-500 dark:text-zinc-400">
        Finn gode viner tilgjengelig i din Vinmonopolet-butikk og se priser fra Oslo Airport Tax
        Free.
      </p>

      <StoreSelector stores={stores} />

      {stores.length === 0 && (
        <p className="mt-6 text-sm text-zinc-400">
          Kunne ikke laste butikker — sjekk internettforbindelsen din.
        </p>
      )}
    </div>
  )
}

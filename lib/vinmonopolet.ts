import type { Store, Wine } from '@/types/wine'

// eslint-disable-next-line @typescript-eslint/no-require-imports
const vmp = require('vinmonopolet')

export async function getStores(): Promise<Store[]> {
  const allStores: Store[] = []
  let response = await vmp.getStores()
  allStores.push(...response.stores)

  while (response.pagination.hasNext) {
    response = await response.pagination.next()
    allStores.push(...response.stores)
  }

  return allStores.sort((a: Store, b: Store) => a.name.localeCompare(b.name, 'nb'))
}

export async function getProductsByStore(
  storeName: string,
  opts?: { limit?: number; page?: number }
): Promise<{ wines: Wine[]; pagination: { hasNext: boolean; totalResults: number } }> {
  const store = { name: storeName }
  const response = await vmp.getProductsByStore(store, {
    limit: opts?.limit ?? 24,
    page: opts?.page ?? 1,
  })

  return {
    wines: response.products as Wine[],
    pagination: {
      hasNext: response.pagination.hasNext,
      totalResults: response.pagination.totalResults,
    },
  }
}

export async function getProduct(productCode: string): Promise<Wine> {
  return vmp.getProduct(productCode) as Promise<Wine>
}

import * as cheerio from 'cheerio'
import type { TaxFreeProduct } from '@/types/wine'

const BASE_URL = 'https://www.oslotaxfree.no'

// Wine category paths on oslotaxfree.no
const WINE_PATHS = [
  '/Vin-og-sprit/Rødvin/',
  '/Vin-og-sprit/Hvitvin/',
  '/Vin-og-sprit/Musserende-vin/',
  '/Vin-og-sprit/Rosévin/',
]

const BROWSER_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xhtml+xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'nb-NO,nb;q=0.9,no;q=0.8,en;q=0.7',
  'Accept-Encoding': 'gzip, deflate, br',
  Connection: 'keep-alive',
}

async function fetchPage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: BROWSER_HEADERS, cache: 'no-store' })
    if (!res.ok) return null
    return res.text()
  } catch {
    return null
  }
}

function parseProducts(html: string, categoryUrl: string): TaxFreeProduct[] {
  const $ = cheerio.load(html)
  const products: TaxFreeProduct[] = []

  // NOTE: These selectors are based on common e-commerce patterns.
  // Verify against the live site if results are empty.
  // Typical patterns: .product-item, .product-card, article.product, li.product
  $('[class*="product"]').each((_, el) => {
    const $el = $(el)

    const name = $el.find('[class*="name"], [class*="title"], h2, h3').first().text().trim()
    const priceText = $el.find('[class*="price"]').first().text().trim()
    const href = $el.find('a').first().attr('href')
    const imgSrc = $el.find('img').first().attr('src')

    if (!name || !priceText) return

    const price = parseFloat(priceText.replace(/[^\d,]/g, '').replace(',', '.'))
    if (isNaN(price) || price <= 0) return

    const url = href
      ? href.startsWith('http')
        ? href
        : `${BASE_URL}${href}`
      : categoryUrl

    // Extract producer from name (typically "Producer - Wine Name" or just the name)
    const separatorIdx = name.indexOf(' - ')
    const producer = separatorIdx > -1 ? name.slice(0, separatorIdx) : name

    products.push({
      name,
      producer,
      price,
      currency: 'NOK',
      url,
      imageUrl: imgSrc ?? undefined,
    })
  })

  return products
}

async function scrapeTaxFreeWines(): Promise<TaxFreeProduct[]> {
  const allProducts: TaxFreeProduct[] = []

  for (const path of WINE_PATHS) {
    const url = `${BASE_URL}${path}`
    const html = await fetchPage(url)
    if (html) {
      allProducts.push(...parseProducts(html, url))
    }
  }

  return allProducts
}

// Simple in-memory cache — refreshes every 24h per process lifecycle
let cachedProducts: TaxFreeProduct[] | null = null
let cacheTimestamp = 0
const CACHE_TTL = 24 * 60 * 60 * 1000

export async function getTaxFreeProducts(): Promise<TaxFreeProduct[]> {
  if (cachedProducts && Date.now() - cacheTimestamp < CACHE_TTL) {
    return cachedProducts
  }
  cachedProducts = await scrapeTaxFreeWines()
  cacheTimestamp = Date.now()
  return cachedProducts
}

function normalize(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '')
}

export async function getTaxFreePrice(
  wineName: string,
  producer: string | null
): Promise<{ price: number; product: TaxFreeProduct } | null> {
  const products = await getTaxFreeProducts()
  if (products.length === 0) return null

  const normName = normalize(wineName)
  const normProducer = producer ? normalize(producer) : ''

  // Try exact name match first
  let match = products.find((p) => normalize(p.name) === normName)

  // Then producer + partial name
  if (!match && normProducer) {
    match = products.find(
      (p) =>
        normalize(p.producer).includes(normProducer) ||
        normProducer.includes(normalize(p.producer))
    )
  }

  // Fuzzy: both strings share a significant substring
  if (!match) {
    match = products.find((p) => {
      const n = normalize(p.name)
      return normName.length > 6 && (n.includes(normName.slice(0, 8)) || normName.includes(n.slice(0, 8)))
    })
  }

  if (!match) return null
  return { price: match.price, product: match }
}

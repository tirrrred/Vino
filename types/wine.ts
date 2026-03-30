export interface Store {
  name: string
  streetAddress: string
  streetZip: string
  streetCity: string
  latitude: number | null
  longitude: number | null
  category: string
}

export interface ProductImage {
  url: string
  format: string
}

export interface Wine {
  code: string
  name: string
  productType: string | null
  price: number | null
  pricePerLiter: number | null
  abv: number | null
  containerSize: number | null
  containerType: string | null
  vintage: number | null
  mainProducer: string | null
  mainCountry: string | null
  district: string | null
  mainCategory: { name: string } | null
  mainSubCategory: { name: string } | null
  images: ProductImage[] | null
  averageRating: number | null
  eco: boolean | null
  kosher: boolean | null
  fairTrade: boolean | null
  bioDynamic: boolean | null
  color: string | null
  aroma: string | null
  taste: string | null
  foodPairing: Array<{ name: string }> | null
  url: string | null
}

export interface TaxFreeProduct {
  name: string
  producer: string
  price: number
  currency: string
  url: string
  imageUrl?: string
}

export interface PriceComparison {
  vinmonopoletPrice: number
  taxFreePrice: number
  savings: number
  taxFreeProduct: TaxFreeProduct
}

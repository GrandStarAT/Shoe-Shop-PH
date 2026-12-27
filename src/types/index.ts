export type ProductCategory = 'Kobe' | 'Sabrina' | 'GT Cut'

export interface Product {
  id: string
  indexLabel: string
  name: string
  shortName: string
  watermark: string
  subtitle: string
  description: string
  category: ProductCategory
  price: number
  originalPrice?: number
  rating: number
  colorway: string
  sizes: number[]
  stock: number
  image: string
  isLightTheme: boolean
  theme: {
    bgFrom: string
    bgTo: string
    accent: string
    glow: string
    text: string
    mutedText: string
    watermarkColor: string
    buttonBg: string
    buttonText: string
    cardBg: string
    cardActiveBg: string
    cardBorder: string
  }
  specs: {
    weight: string
    cushion: string
    traction: string
    fit: string
  }
}

export interface CartItem {
  product: Product
  size: number
  quantity: number
}

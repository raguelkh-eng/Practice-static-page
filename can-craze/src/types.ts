export interface Product {
  id: string
  name: string
  description: string
  /** Path to a real product photo, e.g. "/images/monster-black.png". */
  image?: string
  /** Tailwind text color class used for the product name + button */
  accentText: string
  /** Tailwind bg color class used for the "Learn More" button */
  accentBg: string
}

export interface BrandSection {
  id: string
  brandName: string
  tagline?: string
  description?: string
  stats?: { label: string; value: string }[]
  products: Product[]
}
import type { KVNamespace } from '@cloudflare/workers-types'

export type MenuItem = {
  name: string
  description?: string
  price?: number
  alt_option?: string
  prices_by_protein?: Record<string, number>
  color?: string
}

export type MenuSection = {
  title: string
  subtitle?: string
  items: MenuItem[]
  protein_price_band?: 'A' | 'B'
}

export type Menu = {
  notes?: { rice_policy?: string }
  protein_price_bands: Record<'A' | 'B', Record<string, number>>
  sections: MenuSection[]
}

export type Review = { author: string; text: string; rating: number }
export type BlogPost = { title: string; description: string }

export type SiteContent = {
  hero: {
    headline: string
    subheadline: string
    video_src: string
    placeholder_src: string
  }
  contact: {
    phone: string
    address: string
    hours_days: string
    hours_time: string
    order_url: string
    booking_url: string
    google_reviews_url: string
    google_rating: number
  }
  about: { text: string }
  reviews: Review[]
  blog_posts: BlogPost[]
}

export async function getMenu(kv: KVNamespace): Promise<Menu> {
  return JSON.parse((await kv.get('menu')) ?? '{}')
}

export async function getSiteContent(kv: KVNamespace): Promise<SiteContent> {
  return JSON.parse((await kv.get('site')) ?? '{}')
}

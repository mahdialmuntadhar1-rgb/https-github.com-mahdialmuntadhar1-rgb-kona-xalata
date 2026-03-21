export interface Business {
  id: string
  name: string
  phone: string | null
  category: string
  governorate: string
  city: string | null
  address: string | null
  created_at: string
}

export type Language = 'en' | 'ar' | 'ku'

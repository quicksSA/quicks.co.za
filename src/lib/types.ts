// Database types matching your Supabase schema

export type UserType = 'CUSTOMER' | 'PLUMBER'

export interface Plumber {
  id: string
  phone: string
  name: string
  locations: string[]
  is_active: boolean
  plan_status: 'free' | 'trial' | 'paid'
  created_at: string
}

export interface Lead {
  id: string
  customer_phone: string
  customer_name: string | null
  location: string
  description: string
  views_count: number
  status: 'open' | 'closed'
  created_at: string
}

export interface LeadView {
  id: string
  lead_id: string
  plumber_phone: string
  view_position: number
  created_at: string
}


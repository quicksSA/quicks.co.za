import { supabase } from './supabase'
import type { UserType, Plumber } from './types'

/**
 * Identifies if a phone number belongs to a plumber or customer
 * @param phoneNumber - The WhatsApp phone number (format: 27787914905)
 * @returns 'PLUMBER' if phone exists in plumbers table, 'CUSTOMER' otherwise
 */
export async function identifyUserType(phoneNumber: string): Promise<{
  type: UserType
  plumber?: Plumber
}> {
  // Normalize phone number (remove +, spaces, etc.)
  const normalizedPhone = phoneNumber.replace(/[+\s-()]/g, '')
  
  // Check if phone exists in plumbers table
  const { data, error } = await supabase
    .from('plumbers')
    .select('*')
    .eq('phone', normalizedPhone)
    .eq('is_active', true)
    .single()
  
  if (error || !data) {
    // Phone not found in plumbers table = CUSTOMER
    return { type: 'CUSTOMER' }
  }
  
  // Phone found = PLUMBER
  return { 
    type: 'PLUMBER',
    plumber: data as Plumber
  }
}

/**
 * Normalizes a phone number to standard format
 * @param phone - Phone number in any format
 * @returns Normalized phone number (digits only)
 */
export function normalizePhone(phone: string): string {
  return phone.replace(/[+\s-()]/g, '')
}


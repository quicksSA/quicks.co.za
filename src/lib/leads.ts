import { supabase } from './supabase'
import type { Lead } from './types'

/**
 * Creates a new lead from a customer message
 */
export async function createLead(data: {
  customer_phone: string
  customer_name?: string
  location: string
  description: string
}): Promise<Lead | null> {
  const { data: lead, error } = await supabase
    .from('leads')
    .insert({
      customer_phone: data.customer_phone,
      customer_name: data.customer_name || null,
      location: data.location,
      description: data.description,
      views_count: 0,
      status: 'open'
    })
    .select()
    .single()
  
  if (error) {
    console.error('Error creating lead:', error)
    return null
  }
  
  return lead as Lead
}

/**
 * Gets plumbers in a specific location
 */
export async function getPlumbersInLocation(location: string) {
  const { data, error } = await supabase
    .from('plumbers')
    .select('phone, name, locations')
    .eq('is_active', true)
  
  if (error) {
    console.error('Error fetching plumbers:', error)
    return []
  }
  
  // Filter plumbers who serve this location
  // If locations array is empty, they serve all areas
  return data.filter(p => 
    p.locations.length === 0 || 
    p.locations.some(loc => loc.toLowerCase().includes(location.toLowerCase()))
  )
}

/**
 * Increments views_count for a lead
 */
export async function incrementLeadViews(leadId: string): Promise<number> {
  // Get current views_count
  const { data: lead } = await supabase
    .from('leads')
    .select('views_count')
    .eq('id', leadId)
    .single()
  
  if (!lead) return 0
  
  const newCount = lead.views_count + 1
  
  // Update views_count
  await supabase
    .from('leads')
    .update({ views_count: newCount })
    .eq('id', leadId)
  
  return newCount
}


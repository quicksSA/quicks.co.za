/**
 * Wassenger Webhook Handler
 * 
 * This is a backend server endpoint that Wassenger will call when:
 * 1. A customer sends a message (creates a lead)
 * 2. A plumber clicks "VIEW CONTACT" button
 * 
 * DEPLOYMENT OPTIONS:
 * - Supabase Edge Functions (recommended for MVP)
 * - Vercel Serverless Functions
 * - Railway/Render Node.js server
 * - Express.js server
 */

import { createClient } from '@supabase/supabase-js'

// Initialize Supabase admin client (uses service role key)
const supabaseUrl = process.env.SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

/**
 * Normalizes phone number to standard format
 */
function normalizePhone(phone: string): string {
  return phone.replace(/[+\s-()]/g, '')
}

/**
 * Identifies if phone number belongs to a plumber
 */
async function isPlumber(phone: string): Promise<boolean> {
  const normalizedPhone = normalizePhone(phone)
  const { data } = await supabaseAdmin
    .from('plumbers')
    .select('id')
    .eq('phone', normalizedPhone)
    .eq('is_active', true)
    .single()
  
  return !!data
}

/**
 * Extracts location from customer message
 * Simple MVP: looks for common South African locations
 */
function extractLocation(message: string): string {
  const locations = [
    'sandton', 'johannesburg', 'pretoria', 'cape town', 'durban',
    'centurion', 'midrand', 'rosebank', 'parkhurst', 'greenside'
  ]
  
  const lowerMessage = message.toLowerCase()
  for (const loc of locations) {
    if (lowerMessage.includes(loc)) {
      return loc.charAt(0).toUpperCase() + loc.slice(1)
    }
  }
  
  // Default if no location found
  return 'Johannesburg'
}

/**
 * Handles incoming WhatsApp message from Wassenger
 */
export async function handleWassengerWebhook(req: any) {
  try {
    // Wassenger webhook payload structure
    const { phone, message, buttonId } = req.body
    
    if (!phone || !message) {
      return { error: 'Missing phone or message' }
    }
    
    const normalizedPhone = normalizePhone(phone)
    const isPlumberUser = await isPlumber(normalizedPhone)
    
    // ============================================
    // SCENARIO 1: PLUMBER CLICKS "VIEW CONTACT"
    // ============================================
    if (isPlumberUser && buttonId === 'view_contact') {
      // Extract lead_id from button data (Wassenger can pass this)
      const leadId = req.body.leadId || req.body.data?.leadId
      
      if (!leadId) {
        return { error: 'Missing lead_id' }
      }
      
      // Check if lead still has < 5 views
      const { data: lead } = await supabaseAdmin
        .from('leads')
        .select('views_count, customer_phone, status')
        .eq('id', leadId)
        .single()
      
      if (!lead || lead.status !== 'open') {
        return { 
          message: 'Lead already taken or closed',
          sendToPlumber: '❌ This lead is no longer available.'
        }
      }
      
      if (lead.views_count >= 5) {
        return { 
          message: 'Lead already has 5 views',
          sendToPlumber: '❌ Sorry, this lead already has 5 plumbers viewing it.'
        }
      }
      
      // Check if plumber already viewed this lead
      const { data: existingView } = await supabaseAdmin
        .from('lead_views')
        .select('id')
        .eq('lead_id', leadId)
        .eq('plumber_phone', normalizedPhone)
        .single()
      
      if (existingView) {
        return {
          message: 'Plumber already viewed this lead',
          sendToPlumber: 'You have already viewed this lead.'
        }
      }
      
      // Increment views_count
      const newViewsCount = lead.views_count + 1
      await supabaseAdmin
        .from('leads')
        .update({ views_count: newViewsCount })
        .eq('id', leadId)
      
      // Record the view
      await supabaseAdmin
        .from('lead_views')
        .insert({
          lead_id: leadId,
          plumber_phone: normalizedPhone,
          view_position: newViewsCount
        })
      
      // Send customer phone to plumber
      return {
        success: true,
        sendToPlumber: `✅ You're #${newViewsCount} of 5\n\nCustomer Phone: ${lead.customer_phone}\nCall them now!`
      }
    }
    
    // ============================================
    // SCENARIO 2: CUSTOMER SENDS MESSAGE
    // ============================================
    if (!isPlumberUser) {
      // Extract customer info from message
      const location = extractLocation(message)
      
      // Simple name extraction (looks for "my name is" pattern)
      let customerName = null
      const nameMatch = message.match(/my name is ([^,.!?]+)/i)
      if (nameMatch) {
        customerName = nameMatch[1].trim()
      }
      
      // Save lead to database
      const { data: newLead, error } = await supabaseAdmin
        .from('leads')
        .insert({
          customer_phone: normalizedPhone,
          customer_name: customerName,
          location: location,
          description: message,
          views_count: 0,
          status: 'open'
        })
        .select()
        .single()
      
      if (error) {
        console.error('Error saving lead:', error)
        return { error: 'Failed to save lead' }
      }
      
      // Find plumbers in same location
      const { data: plumbers } = await supabaseAdmin
        .from('plumbers')
        .select('phone, locations')
        .eq('is_active', true)
      
      const matchingPlumbers = plumbers?.filter(p => 
        p.locations.includes(location) || p.locations.length === 0
      ) || []
      
      // Send confirmation to customer
      const customerMessage = `✅ Got it!\n\nYour request has been sent to plumbers in your area.\nUp to 5 professionals may contact you shortly.`
      
      // Broadcast to plumbers (you'll use Wassenger API for this)
      const plumberMessages = matchingPlumbers.map(plumber => ({
        phone: plumber.phone,
        message: `🔔 New Plumbing Request – ${location}\n\nNeed: ${message.substring(0, 100)}${message.length > 100 ? '...' : ''}\nCustomer is waiting.\n\n[VIEW CONTACT]\nFirst 5 only ⚡`,
        leadId: newLead.id
      }))
      
      return {
        success: true,
        leadId: newLead.id,
        sendToCustomer: customerMessage,
        broadcastToPlumbers: plumberMessages
      }
    }
    
    // ============================================
    // SCENARIO 3: PLUMBER SIGNUP MESSAGE
    // ============================================
    if (isPlumberUser && !buttonId) {
      // Plumber might be sending a signup message
      // For MVP, you handle this manually
      return {
        message: 'Plumber message received',
        sendToPlumber: 'Thanks for your message. We\'ll contact you soon about joining Quicks.co.za'
      }
    }
    
    return { message: 'Message processed' }
    
  } catch (error: any) {
    console.error('Webhook error:', error)
    return { error: error.message }
  }
}


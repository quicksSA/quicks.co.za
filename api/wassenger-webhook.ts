import { createClient } from '@supabase/supabase-js'

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export default async function handler(req: Request) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { 
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }

  try {
    // Get environment variables
    const supabaseUrl = process.env.SUPABASE_URL || 'https://ycctzpsbzodeiwuoqfyw.supabase.co'
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljY3R6cHNiem9kZWl3dW9xZnl3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzA1MDM2NSwiZXhwIjoyMDgyNjI2MzY1fQ.qZ5id1fjispmamisREDTwGtrkuJts71oymsyH5Yzpog'

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error('Missing Supabase environment variables')
    }

    // Initialize Supabase admin client
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })

    // Parse request body
    const payload = await req.json()

    console.log('Webhook received:', JSON.stringify(payload, null, 2))

    // Extract data from Wassenger webhook payload
    // Based on the actual payload structure we saw:
    const phone = payload.data?.fromNumber || payload.phone || payload.from?.phone || payload.contact?.phone || payload.from
    const message = payload.data?.body || payload.message?.text || payload.body || payload.message || payload.text
    const buttonId = payload.buttonId || payload.button?.id || payload.data?.buttonId
    const leadId = payload.leadId || payload.data?.leadId

    if (!phone) {
      console.error('Missing phone number in payload:', payload)
      return new Response(
        JSON.stringify({ error: 'Missing phone number', received: payload }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // Normalize phone number
    const normalizePhone = (phone: string): string => {
      return phone.replace(/[+\s-()]/g, '').replace(/^27/, '27')
    }

    const normalizedPhone = normalizePhone(String(phone))

    // Check if phone belongs to a plumber
    const { data: plumberData } = await supabaseAdmin
      .from('plumbers')
      .select('id, plan_status')
      .eq('phone', normalizedPhone)
      .eq('is_active', true)
      .single()

    const isPlumber = !!plumberData

    // ============================================
    // SCENARIO 1: PLUMBER CLICKS "VIEW CONTACT"
    // ============================================
    if (isPlumber && buttonId === 'view_contact' && leadId) {
      // Check payment status
      if (plumberData.plan_status !== 'paid' && plumberData.plan_status !== 'trial') {
        return new Response(
          JSON.stringify({ 
            sendToPlumber: '❌ Please upgrade to access leads. Contact us to get started.'
          }),
          { 
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        )
      }

      // Check if lead still has < 5 views
      const { data: lead } = await supabaseAdmin
        .from('leads')
        .select('views_count, customer_phone, status')
        .eq('id', leadId)
        .single()

      if (!lead || lead.status !== 'open') {
        return new Response(
          JSON.stringify({ 
            sendToPlumber: '❌ This lead is no longer available.'
          }),
          { 
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        )
      }

      if (lead.views_count >= 5) {
        return new Response(
          JSON.stringify({ 
            sendToPlumber: '❌ Sorry, this lead already has 5 plumbers viewing it.'
          }),
          { 
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        )
      }

      // Check if plumber already viewed this lead
      const { data: existingView } = await supabaseAdmin
        .from('lead_views')
        .select('id')
        .eq('lead_id', leadId)
        .eq('plumber_phone', normalizedPhone)
        .single()

      if (existingView) {
        return new Response(
          JSON.stringify({
            sendToPlumber: 'You have already viewed this lead.'
          }),
          { 
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        )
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

      return new Response(
        JSON.stringify({
          success: true,
          sendToPlumber: `✅ You're #${newViewsCount} of 5\n\nCustomer Phone: ${lead.customer_phone}\nCall them now!`
        }),
        { 
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // ============================================
    // SCENARIO 2: CUSTOMER SENDS MESSAGE
    // ============================================
    if (!isPlumber && message) {
      // Extract location from message
      const extractLocation = (msg: string): string => {
        const locations = [
          'sandton', 'johannesburg', 'pretoria', 'cape town', 'durban',
          'centurion', 'midrand', 'rosebank', 'parkhurst', 'greenside'
        ]
        
        const lowerMessage = msg.toLowerCase()
        for (const loc of locations) {
          if (lowerMessage.includes(loc)) {
            return loc.charAt(0).toUpperCase() + loc.slice(1)
          }
        }
        
        return 'Johannesburg' // Default
      }

      const location = extractLocation(message)

      // Extract customer name
      let customerName = null
      const nameMatch = message.match(/my name is ([^,.!?]+)/i) || message.match(/i'?m ([^,.!?]+)/i)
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
        return new Response(
          JSON.stringify({ error: 'Failed to save lead', details: error.message }),
          { 
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          }
        )
      }

      // Find plumbers in same location
      const { data: plumbers } = await supabaseAdmin
        .from('plumbers')
        .select('phone, locations, plan_status')
        .eq('is_active', true)
        .in('plan_status', ['paid', 'trial', 'free'])

      const matchingPlumbers = plumbers?.filter(p => 
        (p.locations.includes(location) || p.locations.length === 0) &&
        (p.plan_status === 'paid' || p.plan_status === 'trial' || p.plan_status === 'free')
      ) || []

      console.log('Lead created:', newLead.id, 'Matching plumbers:', matchingPlumbers.length)

      // Return response (Wassenger will handle sending messages via their API)
      return new Response(
        JSON.stringify({
          success: true,
          leadId: newLead.id,
          sendToCustomer: `✅ Got it!\n\nYour request has been sent to plumbers in your area.\nUp to 5 professionals may contact you shortly.`,
          broadcastToPlumbers: matchingPlumbers.map(plumber => ({
            phone: plumber.phone,
            message: `🔔 New Plumbing Request – ${location}\n\nNeed: ${message.substring(0, 100)}${message.length > 100 ? '...' : ''}\nCustomer is waiting.\n\n[VIEW CONTACT]\nFirst 5 only ⚡`,
            leadId: newLead.id
          }))
        }),
        { 
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // ============================================
    // SCENARIO 3: PLUMBER SIGNUP MESSAGE
    // ============================================
    if (isPlumber && !buttonId) {
      return new Response(
        JSON.stringify({
          sendToPlumber: 'Thanks for your message. We\'ll contact you soon about joining Quicks.co.za'
        }),
        { 
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      )
    }

    // Default response
    return new Response(
      JSON.stringify({ message: 'Message processed', received: payload }),
      { 
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )

  } catch (error: any) {
    console.error('Webhook error:', error)
    return new Response(
      JSON.stringify({ error: error.message, stack: error.stack }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
}


import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Get Supabase credentials from environment (automatically available)
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || 'https://ycctzpsbzodeiwuoqfyw.supabase.co'
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljY3R6cHNiem9kZWl3dW9xZnl3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzA1MDM2NSwiZXhwIjoyMDgyNjI2MzY1fQ.qZ5id1fjispmamisREDTwGtrkuJts71oymsyH5Yzpog'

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

    // Extract data from Wassenger webhook payload
    const phone = payload.phone || payload.from?.phone || payload.contact?.phone || payload.from
    const message = payload.message?.text || payload.body || payload.message || payload.text
    const buttonId = payload.buttonId || payload.button?.id
    const leadId = payload.leadId || payload.data?.leadId

    console.log('Webhook received:', { phone, message, buttonId, leadId })

    if (!phone) {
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
      return phone.replace(/[+\s-()]/g, '')
    }

    const normalizedPhone = normalizePhone(String(phone))

    // Check if phone belongs to a plumber
    const { data: plumberData } = await supabaseAdmin
      .from('plumbers')
      .select('id')
      .eq('phone', normalizedPhone)
      .eq('is_active', true)
      .single()

    const isPlumber = !!plumberData

    // ============================================
    // SCENARIO 1: PLUMBER CLICKS "VIEW CONTACT"
    // ============================================
    if (isPlumber && buttonId === 'view_contact' && leadId) {
      // Check if lead still has < 5 views
      const { data: lead } = await supabaseAdmin
        .from('leads')
        .select('views_count, customer_phone, status')
        .eq('id', leadId)
        .single()

      if (!lead || lead.status !== 'open') {
        return new Response(
          JSON.stringify({ 
            message: 'Lead already taken or closed',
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
            message: 'Lead already has 5 views',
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
            message: 'Plumber already viewed this lead',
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
        .select('phone, locations')
        .eq('is_active', true)

      const matchingPlumbers = plumbers?.filter(p => 
        p.locations.includes(location) || p.locations.length === 0
      ) || []

      console.log('Lead created:', newLead.id, 'Matching plumbers:', matchingPlumbers.length)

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
          message: 'Plumber message received',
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
})

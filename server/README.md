# Backend Webhook Server

This directory contains the webhook handler for Wassenger messages.

## What This Does

When a WhatsApp message arrives via Wassenger, this webhook:

1. **Identifies user type** (Customer or Plumber)
2. **Handles customer messages** → Creates lead, broadcasts to plumbers
3. **Handles plumber button clicks** → Shows customer contact (first 5 only)

## Deployment Options

### Option 1: Supabase Edge Functions (Recommended for MVP)

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Create edge function:
```bash
supabase functions new wassenger-webhook
```

3. Copy `webhook.ts` logic to the function
4. Deploy:
```bash
supabase functions deploy wassenger-webhook
```

### Option 2: Vercel Serverless Function

1. Create `api/wassenger-webhook.ts`:
```typescript
import { handleWassengerWebhook } from '../server/webhook'

export default async function handler(req: any, res: any) {
  const result = await handleWassengerWebhook(req)
  res.json(result)
}
```

2. Deploy to Vercel

### Option 3: Express.js Server

Create `server/index.ts`:
```typescript
import express from 'express'
import { handleWassengerWebhook } from './webhook'

const app = express()
app.use(express.json())

app.post('/webhook/wassenger', async (req, res) => {
  const result = await handleWassengerWebhook(req)
  res.json(result)
})

app.listen(3000, () => {
  console.log('Webhook server running on port 3000')
})
```

## Environment Variables Needed

```env
SUPABASE_URL=https://ycctzpsbzodeiwuoqfyw.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

## Wassenger Webhook Setup

1. Go to Wassenger Dashboard → Developers → Webhooks
2. Add webhook URL: `https://your-server.com/webhook/wassenger`
3. Select events: "Message received", "Button clicked"
4. Save

## Testing

Use a tool like Postman or curl:

```bash
curl -X POST https://your-server.com/webhook/wassenger \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "27787914905",
    "message": "Hi, my name is John. I need a plumber in Sandton today.",
    "buttonId": null
  }'
```


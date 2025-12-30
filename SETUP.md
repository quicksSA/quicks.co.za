# Setup Complete! 🎉

## What's Been Set Up

### ✅ 1. Supabase Integration
- Installed `@supabase/supabase-js`
- Created Supabase client configuration (`src/lib/supabase.ts`)
- Created TypeScript types (`src/lib/types.ts`)
- Created user detection logic (`src/lib/userDetection.ts`)
- Created lead management functions (`src/lib/leads.ts`)

### ✅ 2. Environment Variables
You need to create a `.env` file in the root directory with:

```env
VITE_SUPABASE_URL=https://ycctzpsbzodeiwuoqfyw.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljY3R6cHNiem9kZWl3dW9xZnl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwNTAzNjUsImV4cCI6MjA4MjYyNjM2NX0.zCtB3_EjrCkow5GRnJNrcRPjzIA6NudeK2WqCgSQ1MQ
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljY3R6cHNiem9kZWl3dW9xZnl3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzA1MDM2NSwiZXhwIjoyMDgyNjI2MzY1fQ.qZ5id1fjispmamisREDTwGtrkuJts71oymsyH5Yzpog
```

**⚠️ IMPORTANT:** The `.env` file is gitignored. Create it manually!

### ✅ 3. Backend Webhook Structure
- Created webhook handler (`server/webhook.ts`)
- Created deployment guide (`server/README.md`)

## Next Steps

### 🔴 STEP 1: Create .env File
Create `.env` file in project root with the content above.

### 🔴 STEP 2: Deploy Backend Webhook
Choose one deployment option:

**Option A: Supabase Edge Functions (Easiest)**
```bash
npm install -g supabase
supabase login
supabase link --project-ref ycctzpsbzodeiwuoqfyw
supabase functions new wassenger-webhook
# Copy server/webhook.ts content to supabase/functions/wassenger-webhook/index.ts
supabase functions deploy wassenger-webhook
```

**Option B: Vercel Serverless**
- Create `api/wassenger-webhook.ts`
- Deploy to Vercel
- See `server/README.md` for details

### 🔴 STEP 3: Configure Wassenger Webhook
1. Go to Wassenger Dashboard → Developers → Webhooks
2. Add webhook URL: `https://your-deployed-function-url/webhook/wassenger`
3. Select events: "Message received", "Button clicked"
4. Save

### 🔴 STEP 4: Test the Flow
1. Send a test message from a customer phone
2. Check Supabase → `leads` table for new entry
3. Verify plumbers receive broadcast

### 🔴 STEP 5: Add Test Plumber
Manually add a plumber to test:

```sql
INSERT INTO plumbers (phone, name, locations, is_active, plan_status)
VALUES ('27781234567', 'Test Plumber', ARRAY['Sandton', 'Johannesburg'], true, 'free');
```

## File Structure

```
├── src/
│   ├── lib/
│   │   ├── supabase.ts          # Supabase client config
│   │   ├── types.ts             # TypeScript types
│   │   ├── userDetection.ts     # User type detection
│   │   └── leads.ts             # Lead management functions
│   └── ...
├── server/
│   ├── webhook.ts               # Wassenger webhook handler
│   └── README.md                # Deployment guide
├── .env                         # Environment variables (CREATE THIS!)
└── .env.example                 # Example env file
```

## How It Works

1. **Customer sends WhatsApp message** → Wassenger receives it
2. **Wassenger calls your webhook** → `server/webhook.ts` handles it
3. **Webhook identifies user type** → Checks if phone exists in `plumbers` table
4. **If CUSTOMER** → Creates lead, broadcasts to plumbers
5. **If PLUMBER clicks "VIEW CONTACT"** → Checks views_count, shows phone if < 5

## Testing User Type Detection

You can test the user detection in your frontend:

```typescript
import { identifyUserType } from '@/lib/userDetection'

const result = await identifyUserType('27787914905')
console.log(result.type) // 'CUSTOMER' or 'PLUMBER'
```

## Questions?

Check `server/README.md` for deployment details and webhook setup instructions.


# 🚀 Deploy Webhook to Supabase Edge Functions

## Step-by-Step Guide

### Option A: Via Supabase Dashboard (EASIEST - No CLI needed!)

1. **Go to Supabase Dashboard**
   - Visit: https://supabase.com/dashboard
   - Select your project: `ycctzpsbzodeiwuoqfyw`

2. **Navigate to Edge Functions**
   - Click "Edge Functions" in the left sidebar
   - Click "Create a new function"

3. **Create Function**
   - Function name: `wassenger-webhook`
   - Click "Create function"

4. **Copy the Code**
   - Delete the default code in the editor
   - Copy ALL the code from: `supabase/functions/wassenger-webhook/index.ts`
   - Paste it into the editor

5. **Set Environment Variables**
   - In the function settings, add these secrets:
     - `SUPABASE_URL` = `https://ycctzpsbzodeiwuoqfyw.supabase.co`
     - `SUPABASE_SERVICE_ROLE_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljY3R6cHNiem9kZWl3dW9xZnl3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzA1MDM2NSwiZXhwIjoyMDgyNjI2MzY1fQ.qZ5id1fjispmamisREDTwGtrkuJts71oymsyH5Yzpog`

6. **Deploy**
   - Click "Deploy" button
   - Wait for deployment to complete

7. **Get Your Webhook URL**
   - After deployment, you'll see the function URL
   - It will look like: `https://ycctzpsbzodeiwuoqfyw.supabase.co/functions/v1/wassenger-webhook`
   - **COPY THIS URL** - you'll need it for Wassenger!

---

### Option B: Via CLI (If you can login)

1. **Login to Supabase CLI**
   ```bash
   supabase login
   ```
   (This will open a browser for authentication)

2. **Link Your Project**
   ```bash
   supabase link --project-ref ycctzpsbzodeiwuoqfyw
   ```

3. **Deploy the Function**
   ```bash
   supabase functions deploy wassenger-webhook
   ```

4. **Set Secrets**
   ```bash
   supabase secrets set SUPABASE_URL=https://ycctzpsbzodeiwuoqfyw.supabase.co
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljY3R6cHNiem9kZWl3dW9xZnl3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzA1MDM2NSwiZXhwIjoyMDgyNjI2MzY1fQ.qZ5id1fjispmamisREDTwGtrkuJts71oymsyH5Yzpog
   ```

5. **Get Your Webhook URL**
   - After deployment, the URL will be:
   - `https://ycctzpsbzodeiwuoqfyw.supabase.co/functions/v1/wassenger-webhook`

---

## 🔗 Next: Configure Wassenger Webhook

Once you have your webhook URL:

1. **Go to Wassenger Dashboard**
   - Navigate to: Developers → Webhooks → Create webhook

2. **Fill the Form:**
   - **Name**: `Quicks Lead Processor`
   - **Remote webhook URL**: `https://ycctzpsbzodeiwuoqfyw.supabase.co/functions/v1/wassenger-webhook?secret=your-secret-123`
     - Add `?secret=your-secret-123` for security (use a random string)
   - **Restrict to WhatsApp number**: Leave as "All connected WhatsApp numbers"
   - **Events**: Check `message:in:new` (this is the most important!)

3. **Click "Create webhook"**

---

## ✅ Test Your Webhook

1. Send a test WhatsApp message to your number: `+27787914905`
2. Check Supabase → `leads` table - you should see a new entry
3. Check Wassenger webhook logs to see if it's working

---

## 🐛 Troubleshooting

- **Function not found**: Make sure you deployed the function
- **Environment variables error**: Make sure you set the secrets
- **CORS errors**: The function already handles CORS
- **Not receiving messages**: Check that `message:in:new` event is selected in Wassenger

---

## 📝 Your Webhook URL Format

After deployment, your webhook URL will be:
```
https://ycctzpsbzodeiwuoqfyw.supabase.co/functions/v1/wassenger-webhook
```

Add a secret token for security:
```
https://ycctzpsbzodeiwuoqfyw.supabase.co/functions/v1/wassenger-webhook?secret=your-random-secret-here
```


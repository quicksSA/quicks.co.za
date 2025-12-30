# 🚀 Deploy Webhook to Vercel

## Step-by-Step Guide

### Step 1: Install Dependencies (if needed)

Make sure `@supabase/supabase-js` is installed:

```bash
npm install @supabase/supabase-js
```

### Step 2: Deploy to Vercel

#### Option A: Via Vercel Dashboard (Easiest)

1. **Go to Vercel Dashboard**
   - Visit: https://vercel.com/dashboard
   - Click "Add New..." → "Project"

2. **Import Your Project**
   - If your project is on GitHub:
     - Click "Import Git Repository"
     - Select your repository
     - Click "Import"
   - If your project is local:
     - Click "Import Git Repository"
     - Or use Vercel CLI (see Option B)

3. **Configure Project**
   - Framework Preset: "Other" or "Vite"
   - Root Directory: `./` (leave as is)
   - Build Command: `npm run build` (optional, not needed for API only)
   - Output Directory: `dist` (optional)

4. **Add Environment Variables**
   - Click "Environment Variables"
   - Add these:
     - `SUPABASE_URL` = `https://ycctzpsbzodeiwuoqfyw.supabase.co`
     - `SUPABASE_SERVICE_ROLE_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljY3R6cHNiem9kZWl3dW9xZnl3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzA1MDM2NSwiZXhwIjoyMDgyNjI2MzY1fQ.qZ5id1fjispmamisREDTwGtrkuJts71oymsyH5Yzpog`

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

6. **Get Your Webhook URL**
   - After deployment, you'll see: `https://your-project.vercel.app`
   - Your webhook URL will be: `https://your-project.vercel.app/api/wassenger-webhook`

#### Option B: Via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - Follow the prompts
   - When asked about environment variables, add:
     - `SUPABASE_URL`
     - `SUPABASE_SERVICE_ROLE_KEY`

4. **Get Your URL**
   - Vercel will show you the deployment URL
   - Your webhook: `https://your-project.vercel.app/api/wassenger-webhook`

### Step 3: Update Wassenger Webhook

1. **Go to Wassenger Dashboard**
   - Navigate to: Developers → Webhooks
   - Click the three dots (⋯) next to "Quicks Lead Processor" → Edit

2. **Update Webhook URL**
   - Change URL to: `https://your-project.vercel.app/api/wassenger-webhook`
   - Replace `your-project` with your actual Vercel project name

3. **Save**

### Step 4: Test

1. **Send a test WhatsApp message** to `+27787914905`
2. **Check Vercel Logs**
   - Go to Vercel Dashboard → Your Project → Functions → `api/wassenger-webhook` → Logs
   - You should see the webhook being called

3. **Check Supabase**
   - Go to Supabase Dashboard → Table Editor → `leads`
   - You should see a new lead entry

## ✅ Success!

If you see:
- ✅ No 401 errors in Wassenger
- ✅ New leads in Supabase
- ✅ Logs in Vercel

Then you're done! 🎉

## 🐛 Troubleshooting

- **Function not found**: Make sure the file is at `api/wassenger-webhook.ts`
- **Environment variables error**: Check they're set in Vercel Dashboard
- **Module not found**: Run `npm install @supabase/supabase-js` locally first


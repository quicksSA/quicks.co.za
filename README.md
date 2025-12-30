# Quicks.co.za - WhatsApp Lead Engine

A WhatsApp-only platform that connects customers with local plumbers instantly. Customers send one message, and up to 5 verified plumbers in their area receive the lead simultaneously.

## 🎯 What This Is

**Quicks.co.za** is a request broadcaster that:
- Receives customer requests via WhatsApp
- Broadcasts leads to plumbers in the same location
- Only the first 5 plumbers can access customer contact
- Creates urgency and fairness through real-time competition

## 🏗️ Architecture

### Frontend
- **Landing Page**: React + Vite + TypeScript
- **UI**: shadcn-ui + Tailwind CSS
- **Purpose**: Drive traffic to WhatsApp

### Backend
- **Webhook Handler**: Vercel Serverless Function (`api/wassenger-webhook.ts`)
- **Database**: Supabase (PostgreSQL)
- **Messaging**: Wassenger (WhatsApp Business API)

### Database Schema

**Tables:**
- `plumbers` - Stores plumber information, locations, payment status
- `leads` - Stores customer requests with location and description
- `lead_views` - Tracks which plumbers viewed which leads (first 5 logic)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Wassenger account
- Vercel account (for deployment)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/Tradespeopleproject.git
cd Tradespeopleproject

# Install dependencies
npm install

# Create .env file (see .env.example)
cp .env.example .env
# Add your Supabase credentials

# Run development server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

**⚠️ Never commit `.env` files to GitHub!**

## 📁 Project Structure

```
Tradespeopleproject/
├── api/                          # Vercel serverless functions
│   └── wassenger-webhook.ts      # Main webhook handler
├── src/                          # React frontend
│   ├── components/              # React components
│   ├── lib/                      # Utilities & Supabase client
│   └── pages/                   # Page components
├── supabase/                     # Supabase config & functions
│   └── functions/               # Supabase Edge Functions (legacy)
└── public/                      # Static assets
```

## 🔧 How It Works

### Customer Flow
1. Customer visits landing page
2. Clicks WhatsApp button
3. Sends message: "Hi, I need a plumber in Sandton"
4. Receives automatic confirmation
5. Waits for plumbers to call

### System Flow
1. Wassenger receives WhatsApp message
2. Calls Vercel webhook (`/api/wassenger-webhook`)
3. Webhook saves lead to Supabase
4. Webhook finds plumbers in location
5. Returns broadcast data (Wassenger handles sending)

### Plumber Flow
1. Plumber receives lead notification
2. Taps "VIEW CONTACT" button
3. If in first 5: Gets customer phone number
4. Calls customer directly

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel Dashboard
3. Add environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Deploy

Your webhook URL will be: `https://your-project.vercel.app/api/wassenger-webhook`

### Configure Wassenger

1. Go to Wassenger → Developers → Webhooks
2. Create/Edit webhook
3. URL: `https://your-project.vercel.app/api/wassenger-webhook`
4. Events: Select `message:in:new`

## 📊 Database Setup

Run these SQL commands in Supabase SQL Editor:

```sql
-- See SETUP.md for full database schema
```

## 🧪 Testing

1. Send test WhatsApp message to your number
2. Check Supabase `leads` table for new entry
3. Check Vercel function logs for webhook calls

## 📝 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔐 Security Notes

- Never commit `.env` files
- Service role key should only be used server-side
- Webhook should validate requests (add secret token later)

## 📚 Documentation

- [Supabase Setup](./SETUP.md)
- [Vercel Deployment](./VERCEL_DEPLOY.md)
- [Webhook Handler](./server/README.md)

## 🎯 MVP Features

✅ WhatsApp-only lead capture  
✅ Automatic lead broadcasting  
✅ First 5 plumber access  
✅ Location-based matching  
✅ Payment status checking  

## 🚧 Future Enhancements

- [ ] Automated plumber onboarding
- [ ] Payment integration (Paystack)
- [ ] Analytics dashboard
- [ ] Multi-trade support (electricians, carpenters, etc.)

## 📄 License

Private project - All rights reserved

## 👤 Author

Built for Quicks.co.za

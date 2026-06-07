# WhatsApp AI Sales Agent SaaS

A platform where e-commerce merchants connect their WhatsApp Business number and an AI agent handles all customer conversations in Darija/Arabic/French/English.

## Build Roadmap

| Step | Status | Description |
|------|--------|-------------|
| 1 | ✅ Done | Webhook — receive + send WhatsApp messages |
| 2 | ⏳ Next | AI Handler — Claude understands + responds |
| 3 | ⏳ | Database — save conversations + orders |
| 4 | ⏳ | Dashboard — merchant sees everything |
| 5 | ⏳ | Catalog — merchant adds products |
| 6 | ⏳ | Real merchants testing |

## Part 1 — Webhook Server

### Project Structure

```
backend/
├── src/
│   ├── index.js                 # Express app entry point
│   ├── routes/
│   │   └── webhook.js           # GET + POST /webhook handlers
│   └── services/
│       ├── whatsapp.js          # sendWhatsAppMessage + extractMessage
│       └── aiHandler.js        # Stub (replaced in Part 2)
├── .env.example                 # Required environment variables
├── railway.json                 # Railway deployment config
└── package.json
```

### Local Development

```bash
cd backend
npm install
cp .env.example .env
# Fill in your values in .env
npm run dev
```

Use [ngrok](https://ngrok.com) to expose localhost to Meta for testing:
```bash
ngrok http 3000
# Copy the https URL → paste into Meta webhook field
```

### Environment Variables

| Variable | Where to get it |
|----------|----------------|
| `WHATSAPP_TOKEN` | Meta Developer Portal → App → WhatsApp → API Setup |
| `PHONE_NUMBER_ID` | Same page, under "Phone Number ID" |
| `VERIFY_TOKEN` | You choose any random string |
| `ANTHROPIC_API_KEY` | console.anthropic.com (Part 2) |
| `SUPABASE_URL` | Supabase project settings (Part 3) |
| `SUPABASE_KEY` | Supabase project settings (Part 3) |

### Deploy to Railway

1. Push this repo to GitHub
2. Create new Railway project → "Deploy from GitHub repo"
3. Set root directory to `backend/`
4. Add all env variables in Railway dashboard
5. Copy the Railway public URL → register as Meta webhook URL

### Meta Webhook Setup

In Meta Developer Portal:
- Callback URL: `https://your-railway-app.railway.app/webhook`
- Verify Token: same value as your `VERIFY_TOKEN` env var
- Subscribe to: `messages`

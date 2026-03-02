# IEP Navigator

A free tool helping parents understand their child's Individualized Education Program (IEP). Upload a PDF or paste text, get plain-language analysis, jargon decoded, red flags flagged, and meeting questions generated. Supports 11 languages.

---

## Deploy in ~15 minutes

### Step 1 — Get your Anthropic API key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign in → API Keys → Create Key
3. Copy the key (starts with `sk-ant-...`) — save it somewhere safe

### Step 2 — Push to GitHub
1. Go to [github.com](https://github.com) and create a free account if you don't have one
2. Click **New repository** → name it `iep-navigator` → Create
3. On your computer, open Terminal and run:

```bash
# Navigate to this folder
cd path/to/iep-navigator

# Initialize git and push
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/iep-navigator.git
git push -u origin main
```

### Step 3 — Deploy to Vercel (free)
1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account
2. Click **Add New → Project**
3. Import your `iep-navigator` repository
4. Before clicking Deploy, click **Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from Step 1
5. Click **Deploy**

That's it. Vercel gives you a URL like `iep-navigator.vercel.app` in about 2 minutes.

### Step 4 — Custom domain (optional, ~$12/year)
1. Buy a domain at [namecheap.com](https://namecheap.com) — `iepnavigator.com`, `myiephelp.com`, etc.
2. In Vercel → your project → Settings → Domains → Add your domain
3. Follow the DNS instructions Vercel shows you (takes ~10 minutes to propagate)

---

## Local development

```bash
# Install dependencies
npm install

# Copy env template
cp .env.example .env.local

# Add your API key to .env.local
# ANTHROPIC_API_KEY=sk-ant-...

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project structure

```
iep-navigator/
├── pages/
│   ├── _app.js          # App wrapper, SEO meta tags
│   ├── index.js         # Main application
│   └── api/
│       └── claude.js    # Server-side API route (keeps your key safe)
├── public/              # Static assets (add favicon here)
├── .env.example         # Template — copy to .env.local
├── .gitignore           # Keeps your API key out of git
├── next.config.js
└── package.json
```

---

## Costs

- **Vercel hosting**: Free (Hobby plan covers this easily)
- **Anthropic API**: ~$0.003 per analysis (claude-sonnet-4). At 1,000 analyses/month = ~$3/month
- **Domain**: ~$12/year (optional)

For grant applications or PTI partnerships, this is essentially free to run until you hit serious scale.

---

## Adding a favicon

Drop a `favicon.ico` file into the `/public` folder. Free generators: [favicon.io](https://favicon.io)

# Bruck Gebremeskel — Portfolio Website

## Folder Structure
```
bruck-portfolio/
├── index.html          ← Main portfolio page
├── admin.html          ← Admin dashboard (password protected)
├── style.css           ← Portfolio styles
├── admin.css           ← Admin styles
├── main.js             ← Portfolio JavaScript
├── admin.js            ← Admin JavaScript
└── assets/
    ├── docs/
    │   └── bruck-cv.pdf   ← ⚠ PUT YOUR CV PDF HERE (rename to bruck-cv.pdf)
    └── uploads/           ← Optional: store credential files here
```

## Quick Start (Local)

### Option A — VS Code Live Server (Recommended)
1. Open this folder in VS Code
2. Install "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"
4. Visit `http://localhost:5500`

### Option B — Python (No install needed)
```bash
cd bruck-portfolio
python -m http.server 8080
```
Visit `http://localhost:8080`

## Adding Your CV PDF
1. Export your CV as a PDF
2. Rename it to `bruck-cv.pdf`
3. Place it in `assets/docs/bruck-cv.pdf`

## Admin Dashboard
- URL: `/admin.html`
- Default password: `bruck2024`
- **Change password** in `admin.js` line 3 before deploying!

## Deploy to Vercel (Free, 60 seconds)
1. Create a GitHub repo and push this folder
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Click Deploy — done!

## Deploy to GitHub Pages
1. Push to GitHub
2. Repo Settings → Pages → Source: main branch → / (root)
3. Your site: `https://yourusername.github.io/repo-name`

# Sumit Keshri — Developer & AI Research Portfolio

Personal developer and research portfolio built with semantic HTML5, modern CSS3, and vanilla JavaScript (zero build step required — ready for instant static hosting on **Vercel** via **GitHub**).

## Project Files

```text
sumit-keshri-portfolio/
├── index.html          # Main portfolio application
├── vercel.json         # Vercel static deployment config
├── .gitignore          # Git ignore rules
├── README.md           # Deployment & customization guide
├── start.bat           # Local Windows launcher
├── css/
│   └── styles.css      # Glassmorphic tech-specialist theme (Dark/Light)
└── js/
    ├── data.js         # Central resume, project, research, skills & cert data
    ├── wallpaper.js    # Live interactive aurora & network canvas wallpaper
    └── main.js         # Dynamic renderer, Ctrl+K palette & Owner Edit Portal
```

## Deploy Live on Vercel via GitHub

### 1. Push to GitHub
Open PowerShell inside `sumit-keshri-portfolio` and run:

```powershell
git init
git add .
git commit -m "Initial commit: Sumit Keshri developer portfolio"
git branch -M main
git remote add origin https://github.com/Sumitkeshri3075/sumit-keshri-portfolio.git
git push -u origin main
```
*(Create an empty repository named `sumit-keshri-portfolio` on GitHub first.)*

### 2. Host on Vercel
1. Go to **[vercel.com](https://vercel.com)** and sign in with **GitHub**.
2. Click **Add New → Project** and import `sumit-keshri-portfolio`.
3. Leave **Framework Preset** as **Other** (and **Build Command** empty, **Output Directory** empty / `.`).
4. Click **Deploy** — your portfolio will be live in seconds at `https://sumit-keshri-portfolio.vercel.app` (and auto-updates every time you push to GitHub).

## Updating Content After Publishing
1. Click the **Lock icon** in the top navigation bar and sign in to the **Owner Edit Portal**.
2. Add or edit Projects, Research Papers, Skills, or Certifications.
3. Click **Download `data.js`**, replace `js/data.js` in your repo, and push to GitHub — Vercel will automatically redeploy the updated live site.

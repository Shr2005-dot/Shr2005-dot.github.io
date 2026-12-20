# Shaffan Rizwan — Portfolio

Static personal portfolio site built with plain HTML, CSS, and JavaScript — no build step required, ready for GitHub Pages.

## Projects Highlighted

- **DeskMind — AI Customer Support SaaS** — [Live Demo](https://deskmind-theta.vercel.app/)
- **Pakistan Traffic Accident Severity Prediction** — Team ML pipeline & Streamlit app (no live demo)
- **Finlytics (AI-Powered Personal Finance Tracker)** — Full-stack finance tracker (no live demo)

## Structure

- `index.html` — Page structure and CV content
- `css/style.css` — Responsive dark/light design system
- `js/script.js` — Theme toggle, scroll progress, interactive console tabs, spotlight hover glow, mobile drawer, project filters, copy-to-clipboard, scroll reveal

## Deploy on GitHub Pages

1. Create a new public repository on GitHub (for example, `Shr2005-dot.github.io` for a root user site, or `portfolio` for a project site).
2. From `e:\portfolio`, initialize Git and push:

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/Shr2005-dot/<repo-name>.git
git push -u origin main
```

3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. Your site will be live at:
   - `https://shr2005-dot.github.io/` (if named `Shr2005-dot.github.io`)
   - `https://shr2005-dot.github.io/<repo-name>/` (for any other repo name)

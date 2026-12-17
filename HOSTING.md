# Hosting & Deployment Guide — Sunny Resort 3D

**Sunny Resort 3D** is a **100% static client-side web app** (HTML, CSS, JavaScript + Three.js WebGL2 + Web Audio API + HTML5 Gamepad API).
It needs **no backend server, no database, no API keys, and no external CDN downloads** — all 3D models, textures, and music are self-contained inside the bundle.

---

## Option 1: Fastest Website Hosting (Drag & Drop — Zero Build Tools Needed)

Inside this package, the **`dist/`** folder already contains the compiled, production-ready website with **relative asset paths (`./assets/...`)**, so it works at either a domain root (`https://yourdomain.com/`) or any subfolder (`https://yourdomain.com/sunny-resort/`).

1. Unzip this package.
2. Upload **everything inside the `dist/` folder** (`index.html` and the `assets/` directory) to your web server's public directory (e.g. `public_html/`, `www/`, `/var/www/html/sunny-resort/`, an S3 bucket, Cloudflare R2, or cPanel File Manager).
3. Ensure your site is served over **HTTPS** (or `http://localhost` for local testing).
   > **Important:** Modern browsers (Chrome / Edge) require **HTTPS** (or `localhost`) for the **HTML5 Gamepad API** (controller support & haptic rumble). Plain `http://` over the internet may disable controller input!
4. Open the URL in **Chrome or Edge** (best Gamepad API + dual-motor rumble support).

### One-Click Static Hosts (Free Tiers)
* **Netlify Drop:** Go to `https://app.netlify.com/drop` and drag the **`dist/`** folder onto the page. Instant HTTPS URL in ~10 seconds.
* **Cloudflare Pages:** Create a project → **Direct Upload** → upload the **`dist/`** folder (or connect the GitHub repo with build command `npm run build` and output directory `dist`).
* **Vercel:** Connect the GitHub repo (Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`) or run `npx vercel --prod`.
* **GitHub Pages:** Enable Pages in repo **Settings → Pages** (or deploy `dist/` via GitHub Actions). Because `vite.config.js` uses `base: './'`, subpath URLs like `https://<user>.github.io/<repo>/` work out of the box.

### Nginx / Apache Static Server Notes
No special SPA rewrite rules are required (the app runs on a single `index.html`). Standard static MIME types (`text/html`, `text/css`, `application/javascript`) are all that's needed. Optional caching header for hashed files in `dist/assets/`:
```nginx
location /assets/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## Option 2: Run Locally on Your Computer

> **Do NOT double-click `index.html` directly (`file://`).** ES modules require a local HTTP server.

### A. Without Node.js (Serve the Pre-Built `dist/` Folder Directly)
Using **Python 3** (built into macOS/Linux and common on Windows):
```bash
cd dist
python3 -m http.server 8080
```
Then open **`http://localhost:8080`** in Chrome or Edge.

### B. With Node.js (Development Server or Rebuild From Source)
Requires **Node.js 18+**:
```bash
npm install
npm run dev
```
Open the URL printed in the terminal (default **`http://localhost:5173`**).

To rebuild the production `dist/` folder after editing source files:
```bash
npm run build
npm run preview
```

---

## Browser & Controller Notes for Players
* **Recommended Browsers:** Google Chrome or Microsoft Edge (full HTML5 Gamepad API + dual-motor rumble). Firefox supports controller inputs with limited rumble.
* **GameSir Super Nova Magnetic ABXY:** Use the **`ABXY: Xbox / Switch`** pill in the top-right corner at any time to match the physical magnetic caps on the controller — all in-game coaching cues and the on-screen controller diagram update immediately.
* **Audio Unlock:** Click once or press any controller button/key after loading to unlock Web Audio music & SFX.
* **Keyboard + Mouse Fallback:** Fully playable without a controller (`WASD` move, `J`/`Space` Drive, `K` Lob, `L` Slice, `I` Smash, `E`/Left-Click `RT` Charge, `Q`/Right-Click `LT` Dash, `1–4` D-Pad, `Tab` toggle controller HUD, `Esc` Pause).

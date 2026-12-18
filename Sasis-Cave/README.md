# Sasi's Cave ❤️ (food ordering website)

React + Vite + Three.js (React Three Fiber) + Framer Motion front end, with a small Node/Express backend for orders, the kitchen page and customer reviews. Needs Node 18 or newer.

## Run it
```
npm install
npm start
```
Open the shop address printed in the terminal (default http://localhost:3001). The kitchen page is `/admin`; the passcode is printed in the terminal.
Set your own passcode: `ADMIN_KEY=your-long-secret npm start` (PowerShell: `$env:ADMIN_KEY="your-long-secret"; npm start`).

Live-reload development: run `node server.js` in one terminal (after one `npm run build`) and `npm run dev` in another. Vite proxies `/api` to port 3001.

## What is where
- `src/` React source: `sections/` (Order, Reviews, Sections), `components/` (Scene, UI, Lighting, Reactions), `characters/Burger.jsx` (walking burger), `animations/motion.js`
- `shared/menu.js` the 26-dish menu, prices (₹), veg flags and photo ids, used by both the shop and the server
- `server.js` orders, menu, reviews, kitchen API. Data is saved to `data/db.json` (back it up)
- `scripts/check-images.mjs` checks every menu photo URL: `npm run check:images`

## Food photographs
Photos are real Unsplash photographs loaded from `images.unsplash.com` (the visitor needs internet). Each card uses lazy loading, responsive `srcset` sizes and a loading shimmer. If a photo fails to load, the card shows a plain "Photo unavailable" placeholder instead of a broken image. **The photo ids were not checked from the build environment (no internet access there).** Run `npm run check:images` on your computer; for any FAIL, open unsplash.com, pick a matching photo and paste its id (the `photo-…` part of the image URL) into `shared/menu.js`.

## Reviews
Reviews are saved by the server in `data/db.json` and shown to every visitor. If the server cannot be reached (for example the site is on static hosting), the form says so and saves the review only in the visitor's browser (localStorage); it never claims a server save that did not happen. You can delete reviews on the `/admin` page.

## Hosting
Orders, the kitchen page and shared reviews need the Node server, so host on something that runs Node and has a persistent disk (a VPS, Render, Railway, Fly.io with a volume). Use HTTPS and a long `ADMIN_KEY`. Set `PORT` if the host requires it, `DB_FILE` to put the data file on the persistent disk, and `TRUST_PROXY=1` when behind a proxy (so review rate limiting uses the real visitor address). Static-only hosts (Netlify, GitHub Pages) can show the site, but checkout will fail and reviews stay in each visitor's browser. There is no payment gateway: orders are cash on delivery.

## Accessibility and motion
With "reduce motion" turned on in the system, the automatic walking, particles, cursor effects and beams are switched off. The four burger buttons (Wave, Jump, Spin, Hearts) still work because the visitor presses them.

## Known limits
- Photos depend on the Unsplash CDN (see above).
- Browser testing across devices was not possible in the build environment; the layout uses fluid grids and breakpoints at 420, 700, 800 and 900 px.

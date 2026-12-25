# Wall Art Store — Steel CNC Wall Art (Amplify-ready, static)

A static storefront for steel CNC wall art. No build step, no backend, no external images.
Products, cart and checkout all run in the browser. The cart is saved in `localStorage`.

## What's in this repo

- `index.html` — storefront, product grid, name builder, cart drawer, checkout
- `styles.css` — all styling
- `app.js` — search / filter / sort, product detail, finish & size pickers, name builder, cart, checkout
- `products.js` — the catalogue. **Edit this file to add your own products.**
  Each product has: `name`, `category`, `basePrice` (PKR, Medium size), `material`, `thickness`, `mounting`, `description`, `art` / `artText` (for the SVG preview)
- `amplify.yml` — static-site config for AWS Amplify (`baseDirectory: .`, no build command)
- `README.md` — this file

## Starter catalogue (11 pieces)

Islamic Calligraphy: Bismillah Calligraphy, Ayatul Kursi Panel, Mashallah Calligraphy, Allah Calligraphy
Abstract & Modern: Geometric Hexagon, Flowing Waves, Minimalist Arch
Nature & Landscape: Mountain Range, Tree of Life, Birds at Sunset
Personalised: Custom Family Name (plus the name builder on the page)

Finishes: Powder-coated Black, Brushed Gold, Copper, Stainless Steel, Matte White
Sizes: Small 18 × 12 in, Medium 24 × 16 in, Large 36 × 24 in, XL 48 × 32 in
Payment: Cash on delivery or bank transfer. Delivery Rs 500, free over Rs 30,000.

## Deploy on AWS Amplify (exact steps)

1. Push this folder to GitHub as repo **`AdilAmin88/wall-art-store`**, branch **`main`**.
   (Or create the repo in GitHub first, then push these files to `main`.)
2. Sign in to the AWS Console and open **AWS Amplify**.
3. Click **New app → Host web app**.
4. Choose **GitHub**, authorise AWS to read your GitHub account, and pick:
   - Repository: **`AdilAmin88/wall-art-store`**
   - Branch: **`main`**
5. On the build settings page, leave the detected settings as they are.
   This site needs no build — `amplify.yml` in the repo already sets
   `baseDirectory: .` with no build command.
6. Click **Save and deploy**.
7. When the build finishes, Amplify gives you a live URL like
   `https://main.xxxxx.amplifyapp.com`. Open it and check the shop, cart and checkout.
8. Optional — your own domain: in Amplify, **Domain management → Add domain**,
   then add the DNS records Amplify shows at your domain registrar.

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or open `index.html` directly in a browser (cart uses `localStorage`, which works from `file://` in most browsers, but serving it locally is more reliable).

## Limitations vs the full Muse store

- **No owner Manage panel** — there is no login or admin area in this static version.
  To change products, edit `products.js` and push the change to GitHub; Amplify redeploys automatically.
- **No saved orders on a server** — checkout shows an on-screen order confirmation
  (order number, total, payment method) but does not send the order anywhere.
  For real orders, take the customer's details from the confirmation flow and
  follow up by phone / WhatsApp, or add a form/backend later.
- **No saved products on a server** — the catalogue lives in `products.js` in this repo.

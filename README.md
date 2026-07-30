# TAG Shoes

A React + Vite front-end portfolio project simulating a shoe e-commerce product page. Built as a take-home / interview demo.

**Live demo:** [tag-shoes.netlify.app](https://tag-shoes.netlify.app)

---

## Setup & running locally

**Prerequisites:** Node.js 18+

```bash
git clone <repo-url>
cd tag-shoes
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Features

### Product grid
- **Best Sellers carousel** — horizontally scrollable with prev / next arrow controls and CSS `scroll-snap` for smooth native scrolling on mouse and touch
- **Shop All grid** — animated transition from carousel to a responsive CSS grid showing all 12 products, with a sort bar (Price: Low → High / High → Low)
- **Staggered entrance animation** — grid cards animate in with a cascading `enterUp` delay

### Product cards
- **Color swatches** — clicking a swatch swaps the product image to that colorway; swatch hex values match the actual photo color
- **Image zoom on hover** — product photo scales up subtly on card hover with a "QUICK SHOP" hint label
- **Click-to-open quick shop** — clicking the image reveals a size selector and Add to Bag button that slides up from the bottom; clicking anywhere outside the card closes it
- **Best Seller badge** — data-driven, shown when `isBestSeller: true`
- **Sale pricing** — sale price + strikethrough original price when `originalPrice` is set in the data
- **Reviews bar** — star rating average and review count at the bottom of each card

### Reviews modal
- Clicking the review count opens a full-screen modal overlay (rendered via `createPortal` to avoid `overflow: hidden` clipping)
- Lists reviewer name, location, star rating, and review text
- Closes on Escape key, backdrop click, or close button; traps body scroll while open

### Cart
- Bag icon in the nav tracks how many items have been added to bag across all cards
- Badge animates in with a spring pop on each increment

### Theme
- Dark / light toggle persisted to `localStorage`
- Full CSS custom property system — all 20+ color values update via a single `data-theme` attribute on `<html>`
- Hero section has an electric lightning bolt strike animation on load; tuned separately for dark and light modes

---

## Project structure

```
src/
  data/
    shoes.json              # Mock product data — 12 shoes, 2–3 colorways each
  components/
    ShoeCard/
      ShoeCard.jsx          # Card: swatch state, quick shop, reviews trigger
      ShoeCard.module.css
    ShoeGrid/
      ShoeGrid.jsx          # Carousel + grid with animated view transition
      ShoeGrid.module.css
    ReviewModal/
      ReviewModal.jsx       # Portal modal with scroll lock and keyboard handling
      ReviewModal.module.css
  App.jsx                   # Root: header, hero, grid section, about, footer
  App.css                   # Layout, header, hero, theme toggle, cart badge
  index.css                 # CSS custom properties (dark + light themes), global reset
```

---

## Tech choices

| Decision | Rationale |
|---|---|
| **Vite** | Fastest dev-server startup; zero config for React |
| **CSS Modules** | Scoped styles with no runtime cost; collision-free class names |
| **CSS custom properties** | Theme switching (dark/light) with a single attribute change — no JS re-renders |
| **`createPortal`** | Reviews modal renders to `document.body` so it isn't clipped by card `overflow: hidden` |
| **Local component state** | Swatch + quick shop state is purely per-card UI — no Context or global store needed |
| **`scroll-snap`** | Native browser carousel behavior, zero library dependency |
| **`key` prop trick** | Re-keying the cart badge element on each count change re-triggers the CSS pop animation |

---

## Mock data shape

`src/data/shoes.json` — each product entry:

```json
{
  "id": 1,
  "name": "Air Phantom Run",
  "description": "Lightweight daily trainer with responsive foam",
  "price": 89.99,
  "originalPrice": 119.99,
  "isBestSeller": true,
  "sizes": [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
  "colors": [
    {
      "name": "Red",
      "hex": "#CC2222",
      "image": "https://images.unsplash.com/..."
    }
  ],
  "reviews": [
    {
      "name": "Rosa T.",
      "location": "Chicago, IL",
      "rating": 4,
      "text": "Runs about half a size small — size up!"
    }
  ]
}
```

- `originalPrice: null` hides the sale display
- `isBestSeller: false` hides the badge and excludes the shoe from the Best Sellers carousel
- `colors` — each entry needs `name`, `hex` (for the swatch dot), and `image` (Unsplash URL)

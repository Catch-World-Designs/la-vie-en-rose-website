# La Vie en Rose Flowers

A single-page storefront for **La Vie en Rose Flowers LLC**, a florist in Oakland, CA. Visitors can browse bouquets by occasion, save favourites, build a cart and send an order or enquiry to the shop.

**Live site:** https://catch-world-designs.github.io/la-vie-en-rose-website/

## What it does

- **Home, Shop, Occasions, Gallery, About, Contact** pages, plus Privacy and Terms.
- **Shop** with six bouquets, occasion filters, sorting and a wishlist.
- **Product pages** with size options (Classic, Deluxe, Premium) that change the price.
- **Cart and checkout** with delivery or pickup, add-ons (chocolates, teddy bear, balloon, vase), date and time window, and form validation.
- **Search overlay** across products and occasions.
- **Contact form** for custom arrangements and wedding enquiries.
- Responsive from phone to desktop.

### How orders and messages are sent

This is a static site with no backend. When a customer submits checkout or the contact form, their email app opens with the order or message pre-filled for `lavieenrose1396@gmail.com`, and they press Send. Cart and wishlist are kept in the browser only.

## Tech

React 19, TypeScript, Vite 7, Tailwind CSS 4, lucide-react. Pages use hash routing (`#/shop`), so they work on GitHub Pages without extra server config.

## Run locally

```bash
npm install
npm run dev       # dev server
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Project structure

```
public/images/     bouquet and studio photos
src/data/catalog.ts  business details, occasions, products, gallery, FAQs
src/pages/         one file per page
src/components/    header, footer, cards, overlays, shared UI
src/lib/           hash router and cart/wishlist store
```

To change products, prices, contact details or opening hours, edit `src/data/catalog.ts`. Put new images in `public/images/` and reference them there.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

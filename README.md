# BOOKORA — Contemporary Online Bookstore

A modern, responsive, multi-page online bookstore storefront built with React, TypeScript, Vite, Tailwind CSS, React Router DOM, Lucide React, and Framer Motion.

## Features

- **Editorial Home Page**: Hero showcase, interactive tabbed book shelves (Best Sellers, New Arrivals, Trending, Recommended, Special Offers), seasonal banner, 10 browsable categories, and newsletter sign-up.
- **Full Catalogue (`/shop`)**: Live search suggestions, category and collection filtering, maximum price slider, minimum rating filter, sorting (popularity, newest, ratings, price), responsive mobile filter drawer, and Load More pagination.
- **Product Details (`/book/:id`)**: Bespoke clothbound cover plate, publisher, ISBN, page count, stock status, quantity selector, wishlist toggle, and related books.
- **Persistent Cart & Wishlist**: Automatic MRP, discount savings, free shipping calculation (orders over ₹999), and LocalStorage persistence across browser refreshes.
- **Demo Checkout (`/checkout`)**: Full address validation, demo payment method selector (no real payment credentials collected), and local order confirmation receipts.
- **Demo Account Pages (`/login`, `/register`)**: Form validation and password visibility toggles; passwords are never stored in browser storage.
- **Brand & Support Pages**: About Us story page, validated Contact form (static mode notice), and accessible legal policy dialogs.
- **Indian Rupee (₹) Formatting**: Consistent `en-IN` currency display throughout.
- **GitHub Pages Ready**: Uses `HashRouter`, relative asset base (`./` by default, overridden by `VITE_BASE_PATH` in GitHub Actions), `public/404.html`, and an official GitHub Actions deployment workflow.

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (for example, `BOOKORA`) and push your project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: BOOKORA bookstore"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
   > **Note**: Make sure `package-lock.json` is committed so `npm ci` works in GitHub Actions. If your local environment uses a different lockfile, run `npm install` once to generate `package-lock.json`.

2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or manually run the workflow from the **Actions** tab). The site will be built into `dist/` with the correct repository base path and published automatically to `https://<your-username>.github.io/<your-repo>/`.

## Tech Stack

- React 19 & TypeScript
- Vite & Tailwind CSS v4
- React Router DOM (`HashRouter`)
- Framer Motion
- Lucide React
- Context API & LocalStorage

## Future Backend Readiness

This frontend keeps all commerce actions cleanly isolated in `src/context/ShopContext.tsx`. To connect a production backend:

- Replace demo authentication in `Login.tsx` / `Register.tsx` with Firebase Auth or your OAuth/JWT backend.
- Replace `placeDemoOrder` in `ShopContext.tsx` with a server-side checkout endpoint and payment gateway (e.g., Razorpay or Stripe).
- Connect `Contact.tsx` and `Newsletter.tsx` forms to an email service or API route.

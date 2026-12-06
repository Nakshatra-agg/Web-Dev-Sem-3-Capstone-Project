# Forma Market — Frontend redesign

This version redesigns the original Shoply storefront as **Forma Market**. The customer, seller/admin, cart, order, reporting, authentication and Socket.IO workflows remain connected to the existing API.

## What changed
- New responsive visual identity, typography, spacing, colors and page layout.
- Redesigned login/register screen, customer product catalogue, basket, checkout, seller inventory, reports and order activity.
- Existing API routes, request payloads, authentication token handling and Socket.IO event handlers are retained in `public/index.html`.

## Backend
The original `server.js`, `src/` models, controllers, routes, middleware, events, database config and seed data are preserved. No backend business logic was intentionally changed.

## Run
1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Run `npm install`.
3. Optional demo data: `npm run seed` (this clears existing collections before inserting demo data).
4. Run `npm start` and open `http://localhost:5000`.

Demo accounts from the seed script:
- Customer: `customer@store.com` / `password123`
- Seller: `seller@store.com` / `password123`
- Admin: `admin@store.com` / `password123`

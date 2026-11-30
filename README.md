# Celebration Cake Zone — Website Starter

A responsive customer ordering website with a local demo cart, custom cake request form, checkout, order tracking, and separate demo admin/kitchen views.

## Run it
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Customer website opens by default.

For a local development server (recommended):
- Install Node.js.
- Open a terminal in this folder.
- Run: `npx serve .`
- Open the local URL shown in the terminal.

## Demo panels
- Admin: open `index.html#admin`
  - Password: `admin123`
- Kitchen: open `index.html#kitchen`
  - Password: `staff123`

Orders are saved in the browser's localStorage, so this is a single-browser demonstration. Admin and customer should use the same browser/device to see the same demo orders.

## Important production limitations
This is a front-end MVP/prototype, not yet a public production e-commerce backend:
- Orders are stored only in this browser, not a shared cloud database.
- Demo passwords are not secure authentication.
- Razorpay payments are not connected; no payment is collected.
- Distance-based delivery charges are not live yet. Shop coordinates, Google Maps API configuration, delivery slabs, and server-side calculation are still required.
- WhatsApp/SMS/email notifications are not connected.
- Product prices and catalogue are sample values and must be replaced with the shop's real prices.
- Image URLs are sample remote images; replace with your own cake photos.

## Recommended next build phase
Move the app to Next.js + Supabase:
1. PostgreSQL tables for products, profiles, orders, order_items, payments, and status history.
2. Supabase Auth with admin/staff/customer roles and Row Level Security.
3. Server-side order creation and price calculation.
4. Supabase Realtime order updates.
5. Razorpay server-side order creation and signature verification.
6. Google Maps Routes API for distance-based delivery fees.
7. Deploy to Vercel with environment variables and a custom domain.

Do not publish the demo login or treat this prototype as a secure live ordering system.

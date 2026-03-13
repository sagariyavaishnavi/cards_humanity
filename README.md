# Cards Against Humanity Clone
A pixel-perfect recreation of the Cards Against Humanity website built with Next.js, Payload CMS, and Medusa.js.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Lucide React.
- **CMS**: Payload CMS 2.x (Headless).
- **Commerce**: Medusa.js 1.x / 2.0 (Open Source Commerce Engine).
- **Database**: PostgreSQL (Postgres 15).

## Features
- **Pixel-Perfect UI**: Strictly monochrome design with CAH typography and iconic "scattered cards" animations.
- **Fully Dynamic**: All content (Hero, Products, Text sections, Footer, Navbar) is managed via Payload CMS. No hardcoded content.
- **Commerce Flow**: Full cart, customer login/registration, and checkout flow integrated with Medusa.js.
- **Two-Way Sync**: Automatically syncs product data between Payload CMS and Medusa.js using hooks and subscribers.
- **Responsive**: Optimized for all devices (Mobile, Tablet, Desktop).
- **SEO Optimized**: Dynamic metadata and structured semantic HTML for a 90+ Lighthouse score.

## Project Structure
- **/frontend**: The Next.js storefront application.
- **/cms**: Payload CMS backend for managing all site content.
- **/backend**: Medusa.js commerce engine for handling orders, cart, and shop logic.

## Setup Instructions

### Prerequisites
- Node.js 20+
- PostgreSQL
- Redis (for Medusa)

### 1. Database Setup
Ensure you have two separate PostgreSQL databases created:
- One for **Payload CMS** (e.g., `cah_cms`)
- One for **Medusa.js** (e.g., `medusa_cah`)

### 2. Medusa.js Backend Setup
```bash
cd backend
npm install
npm run dev
```
Define your environment variables in `.env` (refer to `.env.example`).

### 3. Payload CMS Setup
```bash
cd cms
npm install
npm run dev
```
Define your environment variables in `.env` (refer to `.env.example`).

### 4. Next.js Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Access the site at [http://localhost:3001](http://localhost:3001).

## Integrated Commerce Features
- **Medusa JS SDK**: Directly integrated for high-performance API calls.
- **Persistent Cart**: Uses local storage to persist cart state across sessions.
- **Real-time Auth**: Customer authentication handled via Medusa Store API.
- **Dummy Checkout**: Complete flow including shipping and payment simulation (Manual Payment).

## Two-Way Sync Mechanism
- **Payload ➔ Medusa**: An `afterChange` hook in `cms/src/collections/Products.ts` calls the Medusa Admin API to create/update products.
- **Medusa ➔ Payload**: A subscriber in `backend/src/subscribers/product-update.ts` listens for product updates and patches the data back to Payload CMS.

## Deployment
- **Frontend & CMS**: Deploy to **Vercel** for optimal performance.
- **Medusa Backend**: Deploy to **Render** (Free Tier).
- **Database**: Use **Neon** or **Supabase** for managed PostgreSQL.

## Lighthouse Results
Targeting a **90+ Score** across Performance, Accessibility, Best Practices, and SEO.

# Payload Blank Template - CAH CMS

This template comes configured with the bare minimum to get started on the Cards Against Humanity dynamic content management system.

## Quick start
This template can be deployed directly from Vercel Cloud hosting and it will setup PostgreSQL for your content data.

### Quick Start - local setup
To spin up this template locally, follow these steps:

#### Clone
Ensure you have a standalone copy of this repo on your machine.

#### Development
1. `cd cms && cp .env.example .env` to copy the example environment variables.
2. Update `DATABASE_URI` with your local PostgreSQL connection string.
3. `npm install && npm run dev` to install dependencies and start the dev server.
4. Open [http://localhost:3000](http://localhost:3000) to open the app in your browser.

That's it! Changes made in `./src` will be reflected in your app. Follow the on-screen instructions to login and create your first admin user.

## How it works
The Payload config is tailored specifically to the needs of the CAH storefront. It is pre-configured in the following ways:

### Collections
- **Pages**: Flexible block-based page builder (Hero, Content, Images, Cards).
- **Products**: Managed products with automatic synchronization to Medusa.js.
- **Media**: Uploads enabled collection with pre-configured resizing for optimized web delivery.
- **Users**: Auth-enabled collection for admin panel access.

### Globals
- **Navbar**: Manage logo and navigation links.
- **Footer**: Manage copyright text and secondary links.
- **Settings**: Manage site-wide SEO metadata and favicon.

### Medusa.js Integration
This CMS is customized with an `afterChange` hook on the Products collection to ensure that every time a product is created or updated in Payload, it is instantly synchronized with the Medusa.js commerce engine.

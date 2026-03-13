# Medusa Starter - CAH Backend

## Compatibility
This starter is compatible with versions >= 1.20 and <= 2.0 of `@medusajs/medusa`.

## Getting Started
Visit the [Quickstart Guide](https://docs.medusajs.com/create-medusa-app) to set up a server.
Visit the [Docs](https://docs.medusajs.com/) to learn more about system requirements.

### Quick Start - Local Setup
1. `cd backend && cp .env.example .env`
2. Update `DATABASE_URL` with your Postgres connection string.
3. `npm install`
4. `npm run dev`

## What is Medusa
Medusa is a set of commerce modules and tools that allow you to build rich, reliable, and performant commerce applications without reinventing core commerce logic. The modules can be customized and used to build advanced ecommerce stores like this Cards Against Humanity clone.

## Project Specific Features
- **Payload CMS Two-Way Sync**: A custom subscriber in `src/subscribers/product-update.ts` handles patching data back to Payload CMS when edits are made in the Medusa Admin.
- **Manual Payment & Fulfillment**: Pre-configured for "Dummy" payment processing to satisfy development requirements.
- **Open Source**: All modules are freely available and customizable.

## Community & Contributions
The community and core team are available in [GitHub Discussions](https://github.com/medusajs/medusa/discussions), where you can ask for support, discuss roadmap, and share ideas.

Join our [Discord server](https://discord.gg/medusajs) to meet other community members.

### Other channels
- [GitHub Issues](https://github.com/medusajs/medusa/issues)
- [Twitter](https://twitter.com/medusajs)
- [LinkedIn](https://www.linkedin.com/company/medusajs/)
- [Medusa Blog](https://medusajs.com/blog/)

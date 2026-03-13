// @ts-nocheck
import { buildConfig } from 'payload/config';
import path from 'path';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { slateEditor } from '@payloadcms/richtext-slate';
import { webpackBundler } from '@payloadcms/bundler-webpack';

import Pages from './collections/Pages';
import Products from './collections/Products';
import Media from './collections/Media';
import Footer from './globals/Footer';
import Navbar from './globals/Navbar';
import Settings from './globals/Settings';

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
  admin: {
    user: 'users',
    bundler: webpackBundler(),
  },
  editor: slateEditor({}),
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || process.env.MONGODB_URI, // Fallback for transition
    },
  }),
  secret: process.env.PAYLOAD_SECRET || 'YOUR_SECRET_HERE',
  collections: [
    Pages,
    Products,
    Media,
    {
      slug: 'users',
      auth: true,
      admin: {
        useAsTitle: 'email',
      },
      fields: [],
    },
  ],
  globals: [
    Footer,
    Navbar,
    Settings,
  ],
  typescript: {

    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  graphQL: {
    schemaOutputFile: path.resolve(__dirname, 'generated-schema.graphql'),
  },
});

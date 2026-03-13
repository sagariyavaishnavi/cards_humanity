// @ts-nocheck
import type { CollectionConfig } from 'payload/types';
import { syncProductToMedusa } from '../lib/medusa';

const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'medusaId',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'syncStatus',
      type: 'select',
      options: [
        { label: 'Synced', value: 'synced' },
        { label: 'Pending', value: 'pending' },
        { label: 'Error', value: 'error' },
      ],
      defaultValue: 'pending',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'sections',
      type: 'blocks',
      blocks: [
        {
          slug: 'content',
          fields: [
            {
              name: 'heading',
              type: 'text',
            },
            {
              name: 'body',
              type: 'richText',
            },
            {
              name: 'alignment',
              type: 'select',
              options: [
                { label: 'Left', value: 'left' },
                { label: 'Right', value: 'right' },
              ],
            },
          ],
        },
        {
          slug: 'imageBlock',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'caption',
              type: 'text',
            },
          ],
        },
        {
          slug: 'cardsBlock',
          fields: [
            {
              name: 'heading',
              type: 'text',
            },
            {
              name: 'cards',
              type: 'array',
              fields: [
                {
                  name: 'text',
                  type: 'text',
                },
                {
                  name: 'color',
                  type: 'select',
                  options: [
                    { label: 'White', value: 'white' },
                    { label: 'Black', value: 'black' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation === 'create' || operation === 'update') {
          try {
            // Avoid infinite loop by checking if we are already syncing
            if (req.headers['x-sync-source'] === 'medusa') return;

            console.log(`Product ${doc.name} changed. Syncing to Medusa...`);
            const medusaProduct = await syncProductToMedusa(doc);
            
            if (!doc.medusaId || doc.medusaId !== medusaProduct.id) {
              await req.payload.update({
                collection: 'products',
                id: doc.id,
                data: {
                  medusaId: medusaProduct.id,
                  syncStatus: 'synced',
                },
                // Pass a flag to avoid re-triggering the hook if needed
                // though afterChange doesn't trigger again on update within itself usually 
                // but payload.update will.
              });
            }
          } catch (error) {
            console.error('Sync failed:', error);
            await req.payload.update({
              collection: 'products',
              id: doc.id,
              data: { syncStatus: 'error' },
            });
          }
        }
      },
    ],
  },
};

export default Products;


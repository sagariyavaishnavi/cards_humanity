// @ts-nocheck
import { CollectionConfig } from 'payload/types';

const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'hero',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
        },
        {
          name: 'buttonLabel',
          type: 'text',
        },
        {
          name: 'buttonLink',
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
};

export default Pages;

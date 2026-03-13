// @ts-nocheck
import { GlobalConfig } from 'payload/types';

const Navbar: GlobalConfig = {
  slug: 'navbar',
  fields: [
    {
      name: 'logo',
      type: 'text',
      required: true,
    },
    {
      name: 'links',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
};

export default Navbar;

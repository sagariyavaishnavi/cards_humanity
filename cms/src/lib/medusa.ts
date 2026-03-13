// @ts-nocheck
import axios from 'axios';

const MEDUSA_API_URL = process.env.MEDUSA_API_URL || 'http://localhost:9000';
const MEDUSA_ADMIN_TOKEN = process.env.MEDUSA_ADMIN_TOKEN;

const medusa = axios.create({
  baseURL: MEDUSA_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-medusa-access-token': MEDUSA_ADMIN_TOKEN,
  },
});

export const syncProductToMedusa = async (payloadProduct: any) => {
  try {
    const productData = {
      title: payloadProduct.name,
      description: payloadProduct.description,
      // In a real app, you'd map images and other fields
      // and handle pricing via variants
      options: [{ title: 'Default' }],
      variants: [
        {
          title: 'Default Variant',
          prices: [
            {
              amount: payloadProduct.price * 100, // Medusa uses cents
              currency_code: 'usd',
            },
          ],
          inventory_quantity: 100,
        },
      ],
    };

    if (payloadProduct.medusaId) {
      // Update
      const response = await medusa.post(`/admin/products/${payloadProduct.medusaId}`, productData);
      return response.data.product;
    } else {
      // Create
      const response = await medusa.post('/admin/products', productData);
      return response.data.product;
    }
  } catch (error) {
    console.error('Error syncing to Medusa:', error.response?.data || error.message);
    throw error;
  }
};

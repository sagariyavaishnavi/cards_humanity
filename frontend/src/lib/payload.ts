const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'http://localhost:3000/api';

export const getPageBySlug = async (slug: string) => {
  const res = await fetch(`${PAYLOAD_API_URL}/pages?where[slug][equals]=${slug}`);
  const data = await res.json();
  return data.docs[0];
};

export const getProducts = async () => {
  const res = await fetch(`${PAYLOAD_API_URL}/products`);
  const data = await res.json();
  return data.docs;
};

export const getProductByMedusaId = async (medusaId: string) => {
  const res = await fetch(`${PAYLOAD_API_URL}/products?where[medusaId][equals]=${medusaId}`);
  const data = await res.json();
  return data.docs[0];
};

export const getFooter = async () => {
  const res = await fetch(`${PAYLOAD_API_URL}/globals/footer`);
  const data = await res.json();
  return data;
};

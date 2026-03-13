// @ts-nocheck
import { 
  type SubscriberConfig, 
  type SubscriberArgs,
  ProductService,
} from "@medusajs/medusa"
import axios from "axios"

const PAYLOAD_API_URL = process.env.PAYLOAD_API_URL || "http://localhost:3000/api"
const PAYLOAD_ADMIN_TOKEN = process.env.PAYLOAD_ADMIN_TOKEN

export default async function productUpdateHandler({ 
  data, eventName, container, pluginOptions 
}: SubscriberArgs<Record<string, any>>) {
  const productService: ProductService = container.resolve("productService")
  const productId = data.id

  const product = await productService.retrieve(productId)

  try {
    // Check if product exists in Payload
    const payloadRes = await axios.get(`${PAYLOAD_API_URL}/products?where[medusaId][equals]=${productId}`, {
      headers: {
        'Authorization': `JWT ${PAYLOAD_ADMIN_TOKEN}`
      }
    })

    const payloadProduct = payloadRes.data.docs[0]

    if (payloadProduct) {
      // Sync back to Payload
      await axios.patch(`${PAYLOAD_API_URL}/products/${payloadProduct.id}`, {
        name: product.title,
        description: product.description,
        // price handling is more complex due to variants
      }, {
        headers: {
          'Authorization': `JWT ${PAYLOAD_ADMIN_TOKEN}`,
          'x-sync-source': 'medusa' // To avoid infinite loop
        }
      })
      console.log(`Synced product ${productId} back to Payload CMS`)
    }
  } catch (error) {
    console.error(`Failed to sync product ${productId} back to Payload:`, error.message)
  }
}

export const config: SubscriberConfig = {
  event: ProductService.Events.UPDATED,
  context: {
    subscriberId: "product-update-handler",
  },
}

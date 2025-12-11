"use server"

import { stripe } from "@/lib/stripe"
import { DONATION_PRODUCTS, createCustomDonationProduct } from "@/lib/donation-products"

interface CreateDonationSessionParams {
  productId: string
  customAmountCents?: number
  donationType: "one-time" | "recurring"
  email?: string
  name?: string
  message?: string
}

export async function createDonationCheckoutSession({
  productId,
  customAmountCents,
  donationType,
  email,
  name,
  message,
}: CreateDonationSessionParams): Promise<string> {
  // Find preset product or create custom one
  let product = DONATION_PRODUCTS.find((p) => p.id === productId)

  if (!product && productId.startsWith("donation-custom-") && customAmountCents) {
    // Validate custom amount (minimum $1, maximum $50,000)
    if (customAmountCents < 100 || customAmountCents > 5000000) {
      throw new Error("Invalid donation amount")
    }
    product = createCustomDonationProduct(customAmountCents)
  }

  if (!product) {
    throw new Error(`Product with id "${productId}" not found`)
  }

  // Create Stripe checkout session with embedded UI
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "never",
    customer_email: email || undefined,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.name,
            description: product.description,
          },
          unit_amount: product.priceInCents,
          ...(donationType === "recurring" && {
            recurring: {
              interval: "month",
            },
          }),
        },
        quantity: 1,
      },
    ],
    mode: donationType === "recurring" ? "subscription" : "payment",
    metadata: {
      donorName: name || "",
      donorMessage: message || "",
      donationType,
    },
  })

  if (!session.client_secret) {
    throw new Error("Failed to create checkout session")
  }

  return session.client_secret
}


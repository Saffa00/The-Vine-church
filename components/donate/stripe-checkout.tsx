"use client"

import { useCallback } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { createDonationCheckoutSession } from "@/lib/actions/donations"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface StripeCheckoutProps {
  productId: string
  customAmountCents?: number
  donationType: "one-time" | "recurring"
  email?: string
  name?: string
  message?: string
}

export function StripeCheckout({
  productId,
  customAmountCents,
  donationType,
  email,
  name,
  message,
}: StripeCheckoutProps) {
  const fetchClientSecret = useCallback(() => {
    return createDonationCheckoutSession({
      productId,
      customAmountCents,
      donationType,
      email,
      name,
      message,
    })
  }, [productId, customAmountCents, donationType, email, name, message])

  return (
    <div id="checkout" className="w-full">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}

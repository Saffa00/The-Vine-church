export interface DonationProduct {
  id: string
  name: string
  description: string
  priceInCents: number
  isCustom?: boolean
}

// Preset donation amounts - server-side source of truth
export const DONATION_PRODUCTS: DonationProduct[] = [
  {
    id: "donation-25",
    name: "Donation - $25",
    description: "One-time donation to The Vine Christian Fellowship Ministries International",
    priceInCents: 2500,
  },
  {
    id: "donation-50",
    name: "Donation - $50",
    description: "One-time donation to The Vine Christian Fellowship Ministries International",
    priceInCents: 5000,
  },
  {
    id: "donation-100",
    name: "Donation - $100",
    description: "One-time donation to The Vine Christian Fellowship Ministries International",
    priceInCents: 10000,
  },
  {
    id: "donation-250",
    name: "Donation - $250",
    description: "One-time donation to The Vine Christian Fellowship Ministries International",
    priceInCents: 25000,
  },
  {
    id: "donation-500",
    name: "Donation - $500",
    description: "One-time donation to The Vine Christian Fellowship Ministries International",
    priceInCents: 50000,
  },
  {
    id: "donation-1000",
    name: "Donation - $1000",
    description: "One-time donation to The Vine Christian Fellowship Ministries International",
    priceInCents: 100000,
  },
]

// For custom amounts, we validate server-side
export function createCustomDonationProduct(amountInCents: number): DonationProduct {
  const amountInDollars = amountInCents / 100
  return {
    id: `donation-custom-${amountInCents}`,
    name: `Donation - $${amountInDollars}`,
    description: "One-time donation to The Vine Christian Fellowship Ministries International",
    priceInCents: amountInCents,
    isCustom: true,
  }
}

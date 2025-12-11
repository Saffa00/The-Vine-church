export interface Event {
  id: string
  title: string
  description: string | null
  event_date: string
  location: string | null
  image_url: string | null
  is_featured: boolean
  ministry: "children" | "youth" | "women" | "reformance" | "general"
  created_at: string
  updated_at: string
}

export interface Donation {
  id: string
  stripe_payment_id: string | null
  email: string
  amount: number
  currency: string
  donation_type: "one-time" | "recurring"
  donor_name: string | null
  message: string | null
  status: "pending" | "completed" | "failed" | "cancelled"
  created_at: string
}

export interface NewsletterSubscription {
  id: string
  email: string
  first_name: string | null
  last_name: string | null
  subscribed_at: string
  is_active: boolean
}

export interface Media {
  id: string
  title: string
  description: string | null
  media_type: "sermon" | "podcast" | "photo" | "video"
  url: string | null
  thumbnail_url: string | null
  published_at: string
  is_featured: boolean
  ministry: "children" | "youth" | "women" | "reformance" | "general"
  created_at: string
}

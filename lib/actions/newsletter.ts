"use server"

import { createClient } from "@/lib/supabase/server"

export async function subscribeToNewsletter(formData: FormData) {
  const email = formData.get("email") as string
  const firstName = formData.get("firstName") as string | null
  const lastName = formData.get("lastName") as string | null

  if (!email || !email.includes("@")) {
    return { error: "Valid email is required" }
  }

  try {
    const supabase = await createClient()

    const { error } = await supabase.from("newsletter_subscriptions").insert({
      email,
      first_name: firstName || null,
      last_name: lastName || null,
    })

    if (error) {
      if (error.code === "23505") {
        return { message: "You're already subscribed!" }
      }
      throw error
    }

    return { success: true, message: "Successfully subscribed!" }
  } catch (error) {
    console.error("Newsletter subscription error:", error)
    return { error: "Failed to subscribe. Please try again." }
  }
}

export async function unsubscribeFromNewsletter(email: string) {
  if (!email) {
    return { error: "Email is required" }
  }

  try {
    const supabase = await createClient()

    const { error } = await supabase.from("newsletter_subscriptions").update({ is_active: false }).eq("email", email)

    if (error) throw error

    return { success: true, message: "Successfully unsubscribed" }
  } catch (error) {
    console.error("Newsletter unsubscribe error:", error)
    return { error: "Failed to unsubscribe. Please try again." }
  }
}

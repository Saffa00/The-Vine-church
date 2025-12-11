import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { error } = await supabase.from("newsletter_subscriptions").insert({ email }).select().single()

    if (error) {
      if (error.code === "23505") {
        // Unique constraint violation - email already exists
        return NextResponse.json({ message: "Email already subscribed" }, { status: 200 })
      }
      throw error
    }

    return NextResponse.json({ message: "Successfully subscribed" }, { status: 201 })
  } catch (error) {
    console.error("Newsletter subscription error:", error)
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 })
  }
}

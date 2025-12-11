import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, amount, donationType, name, message, stripePaymentId, status } = body

    if (!email || !amount) {
      return NextResponse.json({ error: "Email and amount are required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("donations")
      .insert({
        email,
        amount: Math.round(amount * 100), // Convert to cents
        donation_type: donationType || "one-time",
        donor_name: name || null,
        message: message || null,
        stripe_payment_id: stripePaymentId || null,
        status: status || "pending",
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ donation: data }, { status: 201 })
  } catch (error) {
    console.error("Error recording donation:", error)
    return NextResponse.json({ error: "Failed to record donation" }, { status: 500 })
  }
}

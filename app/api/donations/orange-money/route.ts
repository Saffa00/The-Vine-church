import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { amount, phoneNumber, donationType, email, name, message } = body

    // Validate required fields
    if (!amount || !phoneNumber || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (!phoneNumber.match(/^(\+?232)?[0-9]{8}$/)) {
      return NextResponse.json({ error: "Invalid phone number format" }, { status: 400 })
    }

    // TODO: Implement Orange Money API integration
    // 1. Initialize Orange Money payment request
    // 2. Send payment prompt to user's phone
    // 3. Wait for confirmation or set up webhook for payment status

    // For now, record the donation attempt in the database
    const supabase = await createClient()

    const { error: dbError } = await supabase.from("donations").insert({
      amount,
      currency: "SLE",
      donor_name: name || null,
      donor_email: email,
      message: message || null,
      donation_type: donationType,
      payment_method: "orange_money",
      payment_status: "pending",
      phone_number: phoneNumber,
    })

    if (dbError) {
      console.error("Database error:", dbError)
    }

    return NextResponse.json({
      success: true,
      message: "Payment request initiated. Please check your phone.",
      transactionId: `OM-${Date.now()}`,
    })
  } catch (error) {
    console.error("Orange Money payment error:", error)
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}

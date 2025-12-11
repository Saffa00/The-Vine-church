import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, event_date, event_time, location, ministry, is_featured } = body

    if (!title || !event_date || !event_time) {
      return NextResponse.json(
        { error: "Title, date, and time are required" },
        { status: 400 }
      )
    }

    // Combine date and time into a single datetime
    const eventDateTime = new Date(`${event_date}T${event_time}:00`)

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("events")
      .insert({
        title,
        description: description || null,
        event_date: eventDateTime.toISOString(),
        location: location || null,
        ministry: ministry || "general",
        is_featured: is_featured || false,
      })
      .select()
      .single()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json(
        { error: "Failed to create event" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: "Event created successfully",
      event: data,
    })
  } catch (error) {
    console.error("Event creation error:", error)
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const upcoming = searchParams.get("upcoming") === "true"
    const featured = searchParams.get("featured") === "true"
    const ministry = searchParams.get("ministry")
    const limit = Number.parseInt(searchParams.get("limit") || "10")

    const supabase = await createClient()

    let query = supabase.from("events").select("*")

    if (upcoming) {
      query = query.gte("event_date", new Date().toISOString())
    }

    if (featured) {
      query = query.eq("is_featured", true)
    }

    if (ministry) {
      query = query.eq("ministry", ministry)
    }

    const { data, error } = await query.order("event_date", { ascending: upcoming }).limit(limit)

    if (error) throw error

    return NextResponse.json({ events: data })
  } catch (error) {
    console.error("Error fetching events:", error)
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 })
  }
}

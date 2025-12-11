import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const featured = searchParams.get("featured") === "true"
    const limit = Number.parseInt(searchParams.get("limit") || "10")

    const supabase = await createClient()

    let query = supabase.from("media").select("*")

    if (type) {
      query = query.eq("media_type", type)
    }

    if (featured) {
      query = query.eq("is_featured", true)
    }

    const { data, error } = await query.order("published_at", { ascending: false }).limit(limit)

    if (error) throw error

    return NextResponse.json({ media: data })
  } catch (error) {
    console.error("Error fetching media:", error)
    return NextResponse.json({ error: "Failed to fetch media" }, { status: 500 })
  }
}

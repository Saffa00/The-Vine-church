"use server"

import { createClient } from "@/lib/supabase/server"
import type { Event } from "@/lib/types"

export async function getUpcomingEvents(limit = 10): Promise<Event[]> {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("events")
      .select("*")
      .gte("event_date", new Date().toISOString())
      .order("event_date", { ascending: true })
      .limit(limit)

    if (error) throw error

    return data || []
  } catch (error) {
    console.error("Error fetching upcoming events:", error)
    return []
  }
}

export async function getFeaturedEvent(): Promise<Event | null> {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("is_featured", true)
      .gte("event_date", new Date().toISOString())
      .order("event_date", { ascending: true })
      .limit(1)
      .single()

    if (error && error.code !== "PGRST116") throw error

    return data || null
  } catch (error) {
    console.error("Error fetching featured event:", error)
    return null
  }
}

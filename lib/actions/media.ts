"use server"

import { createClient } from "@/lib/supabase/server"
import type { Media } from "@/lib/types"

export async function getMediaByType(type: "sermon" | "podcast" | "photo" | "video", limit = 10): Promise<Media[]> {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("media")
      .select("*")
      .eq("media_type", type)
      .order("published_at", { ascending: false })
      .limit(limit)

    if (error) throw error

    return data || []
  } catch (error) {
    console.error(`Error fetching ${type}:`, error)
    return []
  }
}

export async function getFeaturedMedia(limit = 6): Promise<Media[]> {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("media")
      .select("*")
      .eq("is_featured", true)
      .order("published_at", { ascending: false })
      .limit(limit)

    if (error) throw error

    return data || []
  } catch (error) {
    console.error("Error fetching featured media:", error)
    return []
  }
}

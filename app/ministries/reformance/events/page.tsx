import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { EventCard } from "@/components/events/event-card"
import { Flame, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import type { Event } from "@/lib/types"

export const metadata = {
  title: "Reformance Ministry Events | The Vine CFMI",
  description: "Upcoming events for Reformance Ministry at The Vine Christian Fellowship Ministries International",
}

async function getReformanceEvents(): Promise<Event[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("ministry", "reformance")
    .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true })

  if (error) {
    console.error("Error fetching reformance events:", error)
    return []
  }
  return data || []
}

async function getPastReformanceEvents(): Promise<Event[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("ministry", "reformance")
    .lt("event_date", new Date().toISOString())
    .order("event_date", { ascending: false })
    .limit(6)

  if (error) {
    console.error("Error fetching past reformance events:", error)
    return []
  }
  return data || []
}

export default async function ReformanceEventsPage() {
  const [upcomingEvents, pastEvents] = await Promise.all([getReformanceEvents(), getPastReformanceEvents()])

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-primary/10 to-background py-16">
          <div className="container mx-auto px-4">
            <Button variant="ghost" asChild className="mb-6">
              <Link href="/ministries/reformance" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Reformance Ministry
              </Link>
            </Button>
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <Flame className="h-8 w-8 text-primary" />
              </div>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Reformance Ministry Events</h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Transforming lives through outreach and discipleship
              </p>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">Upcoming Events</h2>
            {upcomingEvents.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-muted/50 p-8 text-center">
                <Flame className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground">No upcoming events scheduled at the moment.</p>
                <p className="mt-2 text-sm text-muted-foreground">Check back soon for new activities!</p>
              </div>
            )}
          </div>
        </section>

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <section className="bg-muted/50 py-16">
            <div className="container mx-auto px-4">
              <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">Past Events</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} isPast />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}

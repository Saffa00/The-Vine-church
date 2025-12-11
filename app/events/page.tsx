import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/server"
import { EventCard } from "@/components/events/event-card"
import { EventsTable } from "@/components/events/events-table"
import { AddEventForm } from "@/components/events/add-event-form"
import type { Event } from "@/lib/types"

// Static events that always display (for when database is unavailable)
const staticEvents: Event[] = [
  {
    id: "static-1",
    title: "Youth Thanksgiving",
    description: "Join our youth ministry as we come together to give thanks to God for His blessings throughout the year. A special time of worship, testimonies, and celebration for young people.",
    event_date: "2025-12-14T10:00:00.000Z",
    location: "3 Richard caulker drive hamilton, peninsula road Goderich, freetwon sierra leone, @HQ",
    ministry: "youth",
    is_featured: true,
    image_url: "/worship.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "static-2",
    title: "New Year's Eve Watch Night Service",
    description: "Join us as we usher in the new year together in prayer, praise, and worship. Come and be part of a powerful night of thanksgiving as we reflect on God's faithfulness and step into 2026 with renewed hope and purpose.",
    event_date: "2025-12-31T21:00:00.000Z",
    location: "3 Richard caulker drive hamilton, peninsula road Goderich, freetwon sierra leone, @HQ",
    ministry: "general",
    is_featured: true,
    image_url: "/back.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "static-3",
    title: "Three Days Dry Fast from 1st January to 3rd January",
    description: "Join us as we begin the new year seeking God's face through three powerful days of dry fasting. Together, we will dedicate ourselves to spiritual renewal, intercession for our families, church, and nation.",
    event_date: "2026-01-01T06:00:00.000Z",
    location: "3 Richard caulker drive hamilton, peninsula road Goderich, freetwon sierra leone, @HQ",
    ministry: "general",
    is_featured: true,
    image_url: "/historic-church-building-exterior.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export default async function EventsPage() {
  const supabase = await createClient()

  let dbEvents: Event[] = []
  let pastEvents: Event[] = []

  try {
    const { data: upcoming } = await supabase
      .from("events")
      .select("*")
      .gte("event_date", new Date().toISOString())
      .order("event_date", { ascending: true })

    const { data: past } = await supabase
      .from("events")
      .select("*")
      .lt("event_date", new Date().toISOString())
      .order("event_date", { ascending: false })
      .limit(6)

    dbEvents = upcoming || []
    pastEvents = past || []
  } catch (error) {
    console.error("Error fetching events from database:", error)
  }

  // Combine static events with database events, removing duplicates by title
  const allUpcomingEvents = [...staticEvents, ...dbEvents].filter(
    (event, index, self) => self.findIndex(e => e.title === event.title) === index
  )


  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Get Involved</p>
            <h1 className="mb-6 font-serif text-4xl font-bold md:text-5xl text-balance">Upcoming Events</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Join us for worship services, Bible studies, community outreach, and special events. There's always
              something happening at The Vine.
            </p>
          </div>
        </section>

        {/* Add Event Form */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto">
              <AddEventForm />
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 font-serif text-2xl font-bold">Upcoming Events</h2>
            {allUpcomingEvents && allUpcomingEvents.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {allUpcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-12 text-center">
                <p className="text-muted-foreground">No upcoming events scheduled. Check back soon!</p>
              </div>
            )}

            {allUpcomingEvents && allUpcomingEvents.length > 0 && (
              <div className="mt-12">
                <h3 className="mb-6 font-serif text-xl font-bold">Event List</h3>
                <EventsTable events={allUpcomingEvents} />
              </div>
            )}
          </div>
        </section>

        {/* Past Events */}
        {pastEvents && pastEvents.length > 0 && (
          <section className="py-16 bg-secondary/20">
            <div className="container mx-auto px-4">
              <h2 className="mb-8 font-serif text-2xl font-bold">Past Events</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} isPast />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Weekly Schedule */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-8 text-center font-serif text-2xl font-bold">Weekly Schedule</h2>
              <div className="space-y-4">
                {[
                  { day: "Sunday", time: "10:00AM-1:00PM", event: "Sunday School & Devine service" },
                  { day: "Tuesday", time: "6:00 PM", event: "Prayer Meeting" },
                  { day: "Wednesday", time: "6:00 PM", event: "Mid-Week Service" },
                  { day: "Friday", time: "6:00 PM", event: "Bible Study" },
                  { day: "Saturday", time: "12:00 PM ", event: "DIFFERENT MEETING FROM VARIOUS MINISTRIES." },

                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{item.event}</p>
                      <p className="text-sm text-muted-foreground">{item.day}</p>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

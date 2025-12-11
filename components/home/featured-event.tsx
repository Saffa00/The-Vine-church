import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, MapPin } from "lucide-react"
import type { Event } from "@/lib/types"

interface FeaturedEventProps {
  event: Event | null
}

export function FeaturedEvent({ event }: FeaturedEventProps) {
  if (!event) {
    return null
  }

  const eventDate = new Date(event.event_date)
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  const formattedTime = eventDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <p className="mb-2 text-center text-sm font-medium uppercase tracking-widest text-primary">Don't Miss</p>
        <h2 className="mb-12 text-center font-serif text-3xl font-bold md:text-4xl text-balance">Upcoming Event</h2>

        <Card className="mx-auto max-w-3xl overflow-hidden">
          <div
            className="h-48 bg-cover bg-center md:h-64"
            style={{
              backgroundImage: event.image_url ? `url('${event.image_url}')` : `url('/worship.jpg')`,
            }}
          />
          <CardContent className="p-6 md:p-8">
            <h3 className="mb-4 font-serif text-2xl font-bold md:text-3xl">{event.title}</h3>
            <p className="mb-6 text-muted-foreground leading-relaxed">{event.description}</p>

            <div className="mb-6 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 text-primary" />
                {formattedDate}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                {formattedTime}
              </div>
              {event.location && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  {event.location}
                </div>
              )}
            </div>

            <Button asChild>
              <Link href="/events">View All Events</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

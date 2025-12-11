import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, MapPin } from "lucide-react"
import Image from "next/image"
import type { Event } from "@/lib/types"
import { cn } from "@/lib/utils"

interface EventCardProps {
  event: Event
  isPast?: boolean
}

export function EventCard({ event, isPast = false }: EventCardProps) {
  const eventDate = new Date(event.event_date)
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
  const formattedTime = eventDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <Card className={cn("overflow-hidden transition-shadow hover:shadow-lg", isPast && "opacity-75")}>
      <div className="relative h-48">
        <Image
          src={event.image_url || "/placeholder.svg?height=200&width=350&query=church community event gathering"}
          alt={event.title}
          fill
          className="object-cover"
        />
        {event.is_featured && !isPast && (
          <div className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
            Featured
          </div>
        )}
        {isPast && (
          <div className="absolute left-4 top-4 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Past Event
          </div>
        )}
      </div>
      <CardContent className="p-5">
        <h3 className="mb-3 font-serif text-xl font-semibold line-clamp-1">{event.title}</h3>
        {event.description && (
          <p className="mb-4 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{event.description}</p>
        )}
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-primary" />
            {formattedDate}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-primary" />
            {formattedTime}
          </div>
          {event.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" />
              {event.location}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

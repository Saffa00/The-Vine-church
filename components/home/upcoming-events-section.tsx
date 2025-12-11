import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react"

// Static upcoming events
const upcomingEvents = [
    {
        id: "1",
        title: "Youth Thanksgiving",
        description: "Join our youth ministry as we come together to give thanks to God for His blessings throughout the year.",
        event_date: "2025-12-14T10:00:00.000Z",
        location: "3 Richard caulker drive hamilton, peninsula road Goderich, Freetown Sierra Leone,@HQ",
        ministry: "youth",
    },
    {
        id: "2",
        title: "New Year's Eve Watch Night Service",
        description: "Join us as we usher in the new year together in prayer, praise, and worship.",
        event_date: "2025-12-31T21:00:00.000Z",
        location: "3 Richard caulker drive hamilton, peninsula road Goderich, Freetown Sierra Leone,@HQ",
        ministry: "general",
    },
    {
        id: "3",
        title: "Three Days Dry Fast (Jan 1-3)",
        description: "Seeking God's face through three powerful days of dry fasting for spiritual renewal.",
        event_date: "2026-01-01T06:00:00.000Z",
        location: "3 Richard caulker drive hamilton, peninsula road Goderich, Freetown Sierra Leone,@HQ",
        ministry: "general",
    },
]

export function UpcomingEventsSection() {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
        })
    }

    const formatTime = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        })
    }

    return (
        <section className="py-20 bg-secondary/20 section-ring">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
                        Get Involved
                    </p>
                    <h2 className="font-serif text-3xl font-bold md:text-4xl">
                        Upcoming Events
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Join us for worship, fellowship, and spiritual growth
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {upcomingEvents.map((event) => (
                        <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="h-2 bg-primary" />
                            <CardContent className="p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary capitalize">
                                        {event.ministry}
                                    </span>
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-2 line-clamp-2">
                                    {event.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                    {event.description}
                                </p>
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Calendar className="h-4 w-4 text-primary" />
                                        <span>{formatDate(event.event_date)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Clock className="h-4 w-4 text-primary" />
                                        <span>{formatTime(event.event_date)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <MapPin className="h-4 w-4 text-primary" />
                                        <span className="line-clamp-1">{event.location}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Button asChild size="lg">
                        <Link href="/events" className="flex items-center gap-2">
                            View All Events
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}


import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Event } from "@/lib/types"
import { Calendar, Clock, MapPin } from "lucide-react"

interface EventsTableProps {
    events: Event[]
}

export function EventsTable({ events }: EventsTableProps) {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Event</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead className="hidden md:table-cell">Description</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {events.map((event) => {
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
                            <TableRow key={event.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-primary" />
                                        {formattedDate}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Clock className="h-4 w-4" />
                                        {formattedTime}
                                    </div>
                                </TableCell>
                                <TableCell className="font-semibold">{event.title}</TableCell>
                                <TableCell>
                                    {event.location && (
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <MapPin className="h-4 w-4" />
                                            {event.location}
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell className="hidden max-w-xs truncate text-muted-foreground md:table-cell">
                                    {event.description}
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </div>
    )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Plus, Loader2, CheckCircle } from "lucide-react"

export function AddEventForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)
        setError(null)

        try {
            const formData = new FormData(e.currentTarget)
            const data = {
                title: formData.get("title") as string,
                description: formData.get("description") as string,
                event_date: formData.get("event_date") as string,
                event_time: formData.get("event_time") as string,
                location: formData.get("location") as string,
                ministry: formData.get("ministry") as string,
                is_featured: formData.get("is_featured") === "on",
            }

            const response = await fetch("/api/events", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const result = await response.json()
                throw new Error(result.error || "Failed to create event")
            }

            setSuccess(true)
                ; (e.target as HTMLFormElement).reset()

            // Refresh page to show new event
            setTimeout(() => {
                window.location.reload()
            }, 1500)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to create event")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                    <Plus className="h-5 w-5 text-primary" />
                    Add New Event
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Title */}
                    <div className="space-y-2">
                        <Label htmlFor="title">Event Title *</Label>
                        <Input
                            id="title"
                            name="title"
                            placeholder="e.g., Sunday Worship Service"
                            required
                        />
                    </div>

                    {/* Date and Time */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="event_date">Date *</Label>
                            <Input
                                id="event_date"
                                name="event_date"
                                type="date"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="event_time">Time *</Label>
                            <Input
                                id="event_time"
                                name="event_time"
                                type="time"
                                required
                            />
                        </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                            id="location"
                            name="location"
                            placeholder="e.g., Main Sanctuary"
                        />
                    </div>

                    {/* Ministry */}
                    <div className="space-y-2">
                        <Label htmlFor="ministry">Ministry</Label>
                        <Select name="ministry" defaultValue="general">
                            <SelectTrigger>
                                <SelectValue placeholder="Select ministry" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="general">General</SelectItem>
                                <SelectItem value="children">Children Ministry</SelectItem>
                                <SelectItem value="youth">Youth Ministry</SelectItem>
                                <SelectItem value="women">Women's Ministry</SelectItem>
                                <SelectItem value="reformance">Reformance Ministry</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Describe the event..."
                            rows={3}
                        />
                    </div>

                    {/* Featured */}
                    <div className="flex items-center gap-2">
                        <input
                            id="is_featured"
                            name="is_featured"
                            type="checkbox"
                            className="h-4 w-4 rounded border-gray-300"
                        />
                        <Label htmlFor="is_featured" className="text-sm font-normal">
                            Feature this event on the homepage
                        </Label>
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-sm text-destructive">{error}</p>
                    )}

                    {/* Success */}
                    {success && (
                        <div className="flex items-center gap-2 text-primary">
                            <CheckCircle className="h-4 w-4" />
                            <p className="text-sm">Event created successfully! Refreshing...</p>
                        </div>
                    )}

                    {/* Submit */}
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating Event...
                            </>
                        ) : (
                            <>
                                <Calendar className="mr-2 h-4 w-4" />
                                Create Event
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}

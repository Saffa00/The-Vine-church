import { Card, CardContent } from "@/components/ui/card"
import { Play, Headphones, ImageIcon } from "lucide-react"
import Image from "next/image"
import type { Media } from "@/lib/types"

interface MediaGridProps {
  items: Media[]
  type: "sermon" | "podcast" | "photo" | "video"
}

export function MediaGrid({ items, type }: MediaGridProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-12 text-center">
        <p className="text-muted-foreground">No {type}s available yet. Check back soon!</p>
      </div>
    )
  }

  const getIcon = () => {
    switch (type) {
      case "sermon":
      case "video":
        return Play
      case "podcast":
        return Headphones
      case "photo":
        return ImageIcon
    }
  }

  const Icon = getIcon()

  if (type === "photo") {
    return (
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="group relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={item.thumbnail_url || item.url || "/placeholder.svg?height=300&width=300&query=church event photo"}
              alt={item.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-medium text-white">{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Card key={item.id} className="overflow-hidden transition-shadow hover:shadow-lg">
          <div className="relative aspect-video bg-muted">
            <Image
              src={item.thumbnail_url || "/placeholder.svg?height=200&width=350&query=worship sermon thumbnail"}
              alt={item.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>
          <CardContent className="p-4">
            <h3 className="mb-2 font-serif text-lg font-semibold line-clamp-1">{item.title}</h3>
            {item.description && <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>}
            <p className="mt-2 text-xs text-muted-foreground">
              {new Date(item.published_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

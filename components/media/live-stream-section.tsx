import { Card, CardContent } from "@/components/ui/card"
import { Video, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LiveStreamSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <Card className="overflow-hidden border-2 border-primary/20">
          <div className="grid lg:grid-cols-2">
            {/* Video Embed Placeholder */}
            <div className="relative aspect-video bg-muted lg:aspect-auto lg:min-h-[400px]">
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
                  <Video className="h-10 w-10 text-primary" />
                </div>
                <p className="text-lg font-medium text-muted-foreground">Live Stream</p>
                <p className="text-sm text-muted-foreground">Sundays at 10:00 AM</p>
              </div>
            </div>

            {/* Info Section */}
            <CardContent className="flex flex-col justify-center p-8">
              <div className="mb-2 flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
                </span>
                <span className="text-sm font-medium text-red-500">Watch Live</span>
              </div>
              <h2 className="mb-4 font-serif text-2xl font-bold md:text-3xl">Join Us for Live Worship</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Can't make it in person? Join our live stream every Sunday at 10:00 AM. Experience powerful worship,
                inspiring messages, and connect with our community from anywhere in the world.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <a href="https://www.facebook.com/share/p/1BS8b4WCue/" target="_blank" rel="noopener noreferrer">
                    <Video className="mr-2 h-4 w-4" />
                    Watch on Facebook
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Watch on YouTube
                  </a>
                </Button>
              </div>
            </CardContent>
          </div>
        </Card>
      </div>
    </section>
  )
}

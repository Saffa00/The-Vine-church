import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Upload } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/server"
import { MediaGrid } from "@/components/media/media-grid"
import { LiveStreamSection } from "@/components/media/live-stream-section"
import { PhotoUpload } from "@/components/media/photo-upload"
import Image from "next/image"

export default async function MediaPage() {
  const supabase = await createClient()

  const { data: sermons } = await supabase
    .from("media")
    .select("*")
    .eq("media_type", "sermon")
    .order("published_at", { ascending: false })
    .limit(6)

  const { data: podcasts } = await supabase
    .from("media")
    .select("*")
    .eq("media_type", "podcast")
    .order("published_at", { ascending: false })
    .limit(6)

  const { data: photos } = await supabase
    .from("media")
    .select("*")
    .eq("media_type", "photo")
    .order("published_at", { ascending: false })
    .limit(8)

  // Fetch user-uploaded photos (show all, no approval required for media team uploads)
  const { data: userPhotos } = await supabase
    .from("user_photos")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(12)

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Resources</p>
            <h1 className="mb-6 font-serif text-4xl font-bold md:text-5xl text-balance">Media Center</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Watch sermons, listen to podcasts, and browse our photo gallery. Stay connected with our ministry wherever
              you are.
            </p>
          </div>
        </section>

        {/* Live Stream Section */}
        <LiveStreamSection />

        {/* Sermons Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 font-serif text-2xl font-bold">Recent Sermons</h2>
            <MediaGrid items={sermons || []} type="sermon" />
          </div>
        </section>

        {/* Podcasts Section */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 font-serif text-2xl font-bold">Podcasts & Devotionals</h2>
            <MediaGrid items={podcasts || []} type="podcast" />
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 font-serif text-2xl font-bold">Photo Gallery</h2>
            <MediaGrid items={photos || []} type="photo" />
          </div>
        </section>

        {/* User Photo Upload Section */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Media Team</p>
              <h2 className="mb-4 font-serif text-3xl font-bold">Upload Photos</h2>
              <p className="mx-auto max-w-xl text-muted-foreground">
                Media team members can upload photos from our services to share with the church family.
              </p>
            </div>

            <div className="text-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Photo
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Upload a New Photo</DialogTitle>
                    <DialogDescription>
                      Select a photo file from your device to upload to the church gallery.
                    </DialogDescription>
                  </DialogHeader>
                  <PhotoUpload />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </section>

        {/* Uploaded Photos Gallery */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Community</p>
              <h2 className="mb-4 font-serif text-3xl font-bold">Uploaded Photos</h2>
              <p className="mx-auto max-w-xl text-muted-foreground">
                Photos from our services shared by the media team
              </p>
            </div>

            {userPhotos && userPhotos.length > 0 ? (
              <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {userPhotos.map((photo) => (
                  <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                    <Image
                      src={photo.photo_url || "/worship.jpg"}
                      alt={photo.title || "Church photo"}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="text-sm font-medium text-white truncate">{photo.title}</p>
                        {photo.uploader_name && (
                          <p className="text-xs text-white/80">by {photo.uploader_name}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Placeholder gallery when no photos are uploaded */
              <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <div key={num} className="group relative aspect-square overflow-hidden rounded-lg shadow-md bg-muted">
                    <Image
                      src={num <= 2 ? "/worship.jpg" : num <= 4 ? "/back.jpg" : num <= 6 ? "/historic-church-building-exterior.jpg" : "/charles.jpg"}
                      alt={`Placeholder ${num}`}
                      fill
                      className="object-cover opacity-60"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-sm text-muted-foreground bg-background/80 px-3 py-1 rounded-full">Coming Soon</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

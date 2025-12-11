import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MediaGrid } from "@/components/media/media-grid"
import { Flame, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

export const metadata = {
    title: "Reformance Ministry Media | The Vine CFMI",
    description: "Media resources for Reformance Ministry at The Vine Christian Fellowship Ministries International",
}

export default async function ReformanceMediaPage() {
    const supabase = await createClient()

    const { data: sermons } = await supabase
        .from("media")
        .select("*")
        .eq("ministry", "reformance")
        .eq("media_type", "sermon")
        .order("published_at", { ascending: false })
        .limit(6)

    const { data: videos } = await supabase
        .from("media")
        .select("*")
        .eq("ministry", "reformance")
        .eq("media_type", "video")
        .order("published_at", { ascending: false })
        .limit(6)

    const { data: photos } = await supabase
        .from("media")
        .select("*")
        .eq("ministry", "reformance")
        .eq("media_type", "photo")
        .order("published_at", { ascending: false })
        .limit(8)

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
                            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Reformance Ministry Media</h1>
                            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                                Transformation through worship and service
                            </p>
                        </div>
                    </div>
                </section>

                {/* Videos Section */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="mb-8 font-serif text-2xl font-bold">Outreach Videos</h2>
                        <MediaGrid items={videos || []} type="video" />
                    </div>
                </section>

                {/* Sermons Section */}
                <section className="py-16 bg-secondary/20">
                    <div className="container mx-auto px-4">
                        <h2 className="mb-8 font-serif text-2xl font-bold">Worship & Teaching</h2>
                        <MediaGrid items={sermons || []} type="sermon" />
                    </div>
                </section>

                {/* Photos Section */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="mb-8 font-serif text-2xl font-bold">Photo Gallery</h2>
                        <MediaGrid items={photos || []} type="photo" />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Heart, BookOpen, Coffee, HandHeart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Women's Ministry | The Vine CFMI",
  description:
    "Building a community of women who encourage and support one another in faith at The Vine Christian Fellowship Ministries International",
}

export default function WomensMinistryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero Section with Background Image */}
        <section className="relative py-32 overflow-hidden">
          <Image
            src="/worship.jpg"
            alt="Women's Ministry"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/80 via-purple-800/70 to-background" />
          <div className="container relative mx-auto px-4 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Heart className="h-10 w-10 text-white" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-white md:text-5xl drop-shadow-lg">Women's Ministry</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
              Building a community of women who encourage and support one another in faith
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">About Our Women's Ministry</h2>
              <p className="mb-4 text-muted-foreground">
                The Women's Ministry at The Vine CFMI is a vibrant community of women from all walks of life who come
                together to grow in their relationship with God and with each other. We believe that women have a unique
                and powerful role in the Kingdom of God.
              </p>
              <p className="mb-4 text-muted-foreground">
                Through Bible studies, prayer gatherings, fellowship events, and service opportunities, we support one
                another through life's joys and challenges while growing deeper in our faith and discovering our
                God-given purpose.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center font-serif text-3xl font-bold text-foreground">Our Gatherings</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <BookOpen className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Bible Study</h3>
                <p className="text-sm text-muted-foreground">
                  Weekly women's Bible study exploring Scripture and its application to our daily lives as women of God.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <Coffee className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Fellowship Meetings</h3>
                <p className="text-sm text-muted-foreground">
                  Regular gatherings for fellowship, sharing testimonies, and building meaningful friendships.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <HandHeart className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Outreach & Service</h3>
                <p className="text-sm text-muted-foreground">
                  Community service projects and outreach initiatives to share God's love with those in need.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">Join Our Sisterhood</h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              Every woman is welcome! Come as you are and find a community of sisters who will walk alongside you in
              your faith journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/ministries/women/events">View Upcoming Events</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/ministries/women/media">View Media</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

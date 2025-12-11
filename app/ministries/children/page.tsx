import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Heart, BookOpen, Users, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Children Ministry | The Vine CFMI",
  description: "Nurturing young hearts in faith and love at The Vine Christian Fellowship Ministries International",
}

export default function ChildrenMinistryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero Section with Background Image */}
        <section className="relative py-32 overflow-hidden">
          <Image
            src="/worship.jpg"
            alt="Children Ministry"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-pink-900/80 via-pink-800/70 to-background" />
          <div className="container relative mx-auto px-4 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Heart className="h-10 w-10 text-white" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-white md:text-5xl drop-shadow-lg">Children Ministry</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
              Nurturing young hearts in faith, love, and the Word of God
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">About Our Children Ministry</h2>
              <p className="mb-4 text-muted-foreground">
                At The Vine christain fellowinship ministries international, we believe that children are a gift from God and that it is our responsibility to
                nurture them in the ways of the Lord. Our Children Ministry provides a safe, loving, and fun environment
                where children can learn about Jesus and grow in their faith.
              </p>
              <p className="mb-4 text-muted-foreground">
                Through age-appropriate Bible lessons, worship, crafts, and activities, we help children understand
                God's love for them and equip them with the foundation they need to live as followers of Christ.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center font-serif text-3xl font-bold text-foreground">Our Programs</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <BookOpen className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Sunday School</h3>
                <p className="text-sm text-muted-foreground">
                  Interactive Bible lessons every Sunday morning designed for different age groups.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <Users className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Kids Fellowship</h3>
                <p className="text-sm text-muted-foreground">
                  Mid-week gatherings for games, songs, and learning about God's word together.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <Star className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Special Events</h3>
                <p className="text-sm text-muted-foreground">
                  Holiday programs, vacation Bible school, and fun outreach activities throughout the year.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">Get Your Children Involved</h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              We would love to have your children join us! Contact us to learn more about our programs and how to
              register.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/ministries/children/events">View Upcoming Events</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/ministries/children/media">View Media</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

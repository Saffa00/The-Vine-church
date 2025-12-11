import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Flame, Music, BookOpen, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Youth Ministry | The Vine CFMI",
  description:
    "Empowering the next generation to live boldly for Christ at The Vine Christian Fellowship Ministries International",
}

export default function YouthMinistryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero Section with Background Image */}
        <section className="relative py-32 overflow-hidden">
          <Image
            src="/worship.jpg"
            alt="Youth Ministry"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-orange-900/80 via-orange-800/70 to-background" />
          <div className="container relative mx-auto px-4 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Flame className="h-10 w-10 text-white" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-white md:text-5xl drop-shadow-lg">Youth Ministry</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
              Empowering the next generation to live boldly for Christ
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">About Our Youth Ministry</h2>
              <p className="mb-4 text-muted-foreground">
                Our Youth Ministry is dedicated to helping teenagers and young adults discover their identity in Christ
                and develop a faith that will sustain them throughout their lives. We create an environment where young
                people can ask questions, build meaningful relationships, and grow spiritually.
              </p>
              <p className="mb-4 text-muted-foreground">
                Through dynamic worship, relevant teaching, small groups, and outreach opportunities, we equip our youth
                to be leaders in their schools, communities, and future careers while staying rooted in biblical truth.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center font-serif text-3xl font-bold text-foreground">What We Offer</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <Music className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Youth Worship</h3>
                <p className="text-sm text-muted-foreground">
                  Contemporary worship services designed specifically for youth with relevant messages and powerful
                  praise.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <BookOpen className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Bible Study</h3>
                <p className="text-sm text-muted-foreground">
                  Weekly studies that dive deep into Scripture and address real-life issues facing today's youth.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <Users className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Fellowship & Fun</h3>
                <p className="text-sm text-muted-foreground">
                  Regular social events, retreats, and activities that build lasting friendships and community.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">Join Our Youth Community</h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              Whether you're looking for a place to belong, grow in your faith, or make new friends, our Youth Ministry
              welcomes you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/ministries/youth/events">View Upcoming Events</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/ministries/youth/media">View Media</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

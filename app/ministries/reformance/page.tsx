import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RefreshCw, BookOpen, Users, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Reformance's Ministry | The Vine CFMI",
  description:
    "Transforming lives through spiritual renewal and reformation at The Vine Christian Fellowship Ministries International",
}

export default function ReformanceMinistryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero Section with Background Image */}
        <section className="relative py-32 overflow-hidden">
          <Image
            src="/worship.jpg"
            alt="Reformance Ministry"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-900/80 via-teal-800/70 to-background" />
          <div className="container relative mx-auto px-4 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <RefreshCw className="h-10 w-10 text-white" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-white md:text-5xl drop-shadow-lg">Reformance's Ministry</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
              Transforming lives through spiritual renewal and reformation
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">About Reformance's Ministry</h2>
              <p className="mb-4 text-muted-foreground">
                Reformance's Ministry is dedicated to bringing spiritual renewal and reformation to individuals and
                communities. We believe that through the power of the Holy Spirit and the Word of God, lives can be
                completely transformed and restored.
              </p>
              <p className="mb-4 text-muted-foreground">
                This ministry focuses on helping believers break free from old patterns, renew their minds according to
                Scripture, and walk in the fullness of their calling in Christ. We emphasize practical discipleship,
                spiritual growth, and living out biblical principles in everyday life.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center font-serif text-3xl font-bold text-foreground">Our Focus Areas</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <BookOpen className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Discipleship Training</h3>
                <p className="text-sm text-muted-foreground">
                  Intensive courses designed to deepen understanding of Scripture and develop spiritual maturity.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <Lightbulb className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Renewal Sessions</h3>
                <p className="text-sm text-muted-foreground">
                  Special gatherings focused on spiritual refreshing, inner healing, and breakthrough in Christ.
                </p>
              </div>
              <div className="rounded-lg bg-background p-6 shadow-sm">
                <Users className="mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-serif text-xl font-semibold">Mentorship Program</h3>
                <p className="text-sm text-muted-foreground">
                  One-on-one and group mentoring to help believers grow and become mentors themselves.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">Begin Your Journey of Transformation</h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              Whether you're seeking renewal in your faith or want to help others experience transformation, we invite
              you to join us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/ministries/reformance/events">View Upcoming Events</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/ministries/reformance/media">View Media</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Who We Are</p>
            <h1 className="mb-6 font-serif text-4xl font-bold md:text-5xl text-balance">About Our Church</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Learn about our history, mission, and the values that guide everything we do as a community of believers.
            </p>
          </div>
        </section>

        {/* History Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 items-center lg:grid-cols-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 relative h-80 overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src="/historic-church-building-exterior.jpg"
                    alt="Historic exterior of The Vine Christian Fellowship church building"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
                  <Image src="/worship.jpg" alt="Congregation during a worship service" fill className="object-cover" />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
                  <Image src="/pastore.jpg" alt="Pastor delivering a sermon from the pulpit" fill className="object-cover" />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
                  <Image src="/desmond.jpg" alt="Church members in a community prayer group" fill className="object-cover" />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src="/young-male-pastor-portrait-professional-headshot-f.jpg"
                    alt="A smiling church volunteer"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Our Story</p>
                <h2 className="mb-6 font-serif text-3xl font-bold">Church History</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    The Vine Christian Fellowship Ministries International was founded in 1985 with a small group of
                    dedicated believers who gathered in a living room with a shared vision: to create a community where
                    people from all walks of life could encounter the transforming love of Jesus Christ.
                  </p>
                  <p>
                    From those humble beginnings, God has grown our ministry beyond what we could have imagined. What
                    started as a handful of families has blossomed into a vibrant, multi-generational congregation that
                    spans across multiple locations and reaches communities around the world.
                  </p>
                  <p>
                    Throughout our journey, we have remained committed to our founding principles: sound biblical
                    teaching, fervent worship, genuine fellowship, and compassionate outreach to those in need.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-none shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-4 font-serif text-xl font-bold">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To glorify God by making disciples of all nations, nurturing believers in their faith, and
                    demonstrating the love of Christ through compassionate service to our community and beyond.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Eye className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-4 font-serif text-xl font-bold">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be a thriving community of Spirit-filled believers who transform lives, families, and communities
                    through the power of the Gospel, raising up leaders who will impact generations to come.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-4 font-serif text-xl font-bold">Our Values</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We value authentic worship, biblical truth, genuine community, servant leadership, and a heart for
                    the lost. These core values shape every ministry and decision we make.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* What We Believe */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Statement of Faith</p>
              <h2 className="mb-8 font-serif text-3xl font-bold">What We Believe</h2>
            </div>
            <div className="mx-auto max-w-4xl">
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    title: "The Bible",
                    description:
                      "We believe the Bible is the inspired, infallible Word of God and the supreme authority for faith and life.",
                  },
                  {
                    title: "The Trinity",
                    description:
                      "We believe in one God eternally existing in three persons: Father, Son, and Holy Spirit.",
                  },
                  {
                    title: "Jesus Christ",
                    description:
                      "We believe in the deity of Jesus Christ, His virgin birth, sinless life, atoning death, and resurrection.",
                  },
                  {
                    title: "Salvation",
                    description: "We believe salvation is by grace through faith in Jesus Christ alone, not by works.",
                  },
                  {
                    title: "The Church",
                    description:
                      "We believe in the universal Church, the body of Christ, composed of all true believers.",
                  },
                  {
                    title: "The Return of Christ",
                    description:
                      "We believe in the personal, visible return of Jesus Christ to establish His eternal kingdom.",
                  },
                ].map((belief) => (
                  <Card key={belief.title} className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h3 className="mb-2 font-serif text-lg font-semibold">{belief.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{belief.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

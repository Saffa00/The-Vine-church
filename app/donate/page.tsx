import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DonationForm } from "@/components/donate/donation-form"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Shield, Gift } from "lucide-react"

export default function DonatePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-secondary/20">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">Partner With Us</p>
            <h1 className="mb-6 font-serif text-4xl font-bold md:text-5xl text-balance">Give Online</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Your generous giving enables us to spread the Gospel, serve our community, and make a lasting impact for
              the Kingdom of God.
            </p>
          </div>
        </section>

        {/* Donation Form Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl">
              <DonationForm />
            </div>
          </div>
        </section>

        {/* Why Give Section */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center font-serif text-2xl font-bold">Your Giving Makes a Difference</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-none shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-lg font-bold">Community Outreach</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Your donations help us feed the hungry, clothe the needy, and provide essential services to families
                    in our community.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Gift className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-lg font-bold">Ministry Programs</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Support our youth programs, Bible studies, worship ministry, and leadership development initiatives.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-lg font-bold">Global Missions</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Partner with us to support missionaries and plant churches around the world, spreading the Gospel to
                    all nations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Scripture */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <blockquote className="mx-auto max-w-2xl text-center">
              <p className="mb-4 font-serif text-xl italic text-muted-foreground leading-relaxed">
                "Each of you should give what you have decided in your heart to give, not reluctantly or under
                compulsion, for God loves a cheerful giver."
              </p>
              <cite className="text-sm font-medium text-primary">— 2 Corinthians 9:7</cite>
            </blockquote>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

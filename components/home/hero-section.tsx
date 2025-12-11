import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/back.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
          Welcome to
        </p>
        <h1 className="mb-2 font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 text-balance">
          The Vine Christian Fellowship
          <br />
          <span className="text-primary">Ministries International</span>
        </h1>
        <p className="mb-6 text-lg font-medium text-primary/80 italic animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          AKA CITY OF LIFE
        </p>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 leading-relaxed">
          A welcoming community of believers growing together in faith, love, and service. Join us as we worship, learn,
          and serve together.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <Button size="lg" asChild>
            <Link href="/about">Learn More</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/events">Upcoming Events</Link>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#founder" aria-label="Scroll to content">
            <ChevronDown className="h-8 w-8 text-muted-foreground" />
          </a>
        </div>
      </div>
    </section>
  )
}

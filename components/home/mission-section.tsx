import Link from "next/link"
import { Button } from "@/components/ui/button"

export function MissionSection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground corner-accent">
      <div className="container mx-auto px-4 text-center">
        <h2 className="mb-6 font-serif text-3xl font-bold md:text-4xl text-balance">Our Mission</h2>
        <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed opacity-90">
          To glorify God by making disciples of all nations, nurturing believers in their faith, and demonstrating the
          love of Christ through compassionate service to our community and beyond.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/about">Learn About Us</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            asChild
          >
            <Link href="/donate">Support Our Mission</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

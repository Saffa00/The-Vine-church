import Image from "next/image"

export function FounderSection() {
  return (
    <section id="founder" className="py-20 bg-secondary/20 corner-accent">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <p className="mb-2 text-center text-sm font-medium uppercase tracking-widest text-primary">Our Foundation</p>
          <h2 className="mb-12 text-center font-serif text-3xl font-bold md:text-4xl text-balance">Meet Our Founder</h2>

          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-full border-4 border-primary/20">
              <Image src="/pastore.jpg" alt="Church Founder" fill className="object-cover" />
            </div>
            <div>
              <h3 className="mb-2 font-serif text-2xl font-bold">Apostle Bishop-Elect Pual B Senesie</h3>
              <p className="mb-4 text-sm font-medium text-primary">Founder & General Overseer</p>
              <p className="text-muted-foreground leading-relaxed">
                Apostle Bishop-Elect Paul B Senesie founded The Vine Christian Fellowship Ministries International with a vision to create a
                community where believers could grow in their faith and serve one another. With over 40 years of
                ministry experience, his passion for teaching the Word of God and developing spiritual leaders has
                touched countless lives across the globe.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                His commitment to biblical truth and compassionate leadership continues to guide our ministry as we seek
                to fulfill the Great Commission and bring hope to our community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

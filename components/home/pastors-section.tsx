"use client"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"

const pastors = [
  {
    name: "Apostle Gerald M. Fullah",
    role: "General Oversear Liberia",
    image: "/Gerald.jpg",
    description: "National Overseer in Liberia chapter.",
    bio: "Apostle Gerald M. Fullah is a dedicated servant of God who has been instrumental in establishing and growing The Vine CFMI in Liberia. His passion for the Gospel and commitment to discipleship has impacted countless lives across the nation.",
  },
  {
    name: "Apostle Marcus Pratt",
    role: "Senior Pastor",
    image: "/marcus.jpg",
    description: "Pastor in charge in Kossoh town branch.",
    bio: "Apostle Marcus Pratt leads the Kossoh Town branch with wisdom and compassion. His teaching ministry has strengthened many believers and his heart for community outreach continues to bring hope to those in need.",
  },
  {
    name: "Pastor Nabeiu Samuel Musa",
    role: "Assistant Pastor",
    image: "/musa.jpg",
    description: "Assistant pastor in the headquarter church.",
    bio: "Pastor Nabeiu Samuel Musa serves faithfully as Assistant Pastor at headquarters. His dedication to prayer and pastoral care has been a blessing to the congregation, and he continues to mentor young believers in their faith journey.",
  },
  {
    name: "Reverend Desmond Koroma",
    role: "Senior Pastor",
    image: "/desmond.jpg",
    description: "Pastor in charge in Kenema.",
    bio: "Reverend Desmond Koroma shepherds the Kenema congregation with grace and truth. His leadership has seen significant growth in the church, and his heart for evangelism has reached many in the Eastern Province.",
  },
  {
    name: "Pastor Philip Yambamsu",
    role: "Pastor",
    image: "/placeholder.svg",
    description: "Pastor in charge in Allen town.",
    bio: "Pastor Philip Yambamsu oversees the Allen Town branch with dedication and love. His commitment to biblical teaching and community development has made a lasting impact on the congregation and surrounding community.",
  },
  {
    name: "Pastor Charles",
    role: "Youth Pastor",
    image: "/charles.jpg",
    description: "Overseeing our youth ministry.",
    bio: "Pastor Charles leads our vibrant youth ministry with energy and vision. His ability to connect with young people and guide them in their faith has raised a generation of passionate believers who are on fire for God.",
  },
  {
    name: "Pastor Kelvin Bassie",
    role: "Pastor",
    image: "/placeholder.svg",
    description: "Assistant pastor in Kossoh Town branch.",
    bio: "Pastor Kelvin Bassie serves as a dedicated Assistant Pastor in the Kossoh Town branch. His servant heart and commitment to the Word have been instrumental in supporting the spiritual growth of the congregation.",
  },
  {
    name: "Reverend Albert Doe",
    role: "Senior Pastor",
    image: "/placeholder.svg",
    description: "Pastor in charge in Kbanga Liberia chapter.",
    bio: "Reverend Albert Doe leads the Kbanga Liberia chapter with passion and perseverance. His pioneering spirit has helped establish the church in the region, bringing the light of Christ to many communities.",
  },
]

function PastorCard({ pastor }: { pastor: typeof pastors[0] }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="relative h-[400px] cursor-pointer perspective-1000 group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Front - Photo */}
        <Card
          className="absolute inset-0 overflow-hidden shadow-md hover:shadow-xl transition-all backface-hidden group-hover:ring-4 group-hover:ring-primary group-hover:ring-offset-2 group-hover:ring-offset-background"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative h-64 w-full bg-gray-100">
            <Image
              src={pastor.image}
              alt={pastor.name}
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="p-6 text-center">
            <h3 className="mb-1 font-serif text-xl font-bold">{pastor.name}</h3>
            <p className="mb-2 text-sm font-medium text-primary">{pastor.role}</p>
            <p className="text-xs text-muted-foreground">
              Click to see biography
            </p>
          </div>
        </Card>

        {/* Back - Biography */}
        <Card
          className="absolute inset-0 overflow-hidden shadow-md bg-primary text-primary-foreground p-6 flex flex-col justify-center backface-hidden transition-all group-hover:ring-4 group-hover:ring-primary-foreground group-hover:ring-offset-2 group-hover:ring-offset-primary"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <h3 className="mb-2 font-serif text-xl font-bold text-center">
            {pastor.name}
          </h3>
          <p className="mb-4 text-sm font-medium text-center text-primary-foreground/80">
            {pastor.role}
          </p>
          <p className="text-sm leading-relaxed text-center">{pastor.bio}</p>
          <p className="mt-4 text-xs text-center text-primary-foreground/60">
            Click to flip back
          </p>
        </Card>
      </div>
    </div>
  );
}

export function PastorsSection() {
  return (
    <section id="pastors" className="py-20">
      <div className="container mx-auto px-4">
        <p className="mb-2 text-center text-sm font-medium uppercase tracking-widest text-primary">
          Our Leadership
        </p>

        <h2 className="mb-4 text-center font-serif text-3xl font-bold md:text-4xl text-balance">
          Meet Our Pastors
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground leading-relaxed">
          Our dedicated pastoral team is committed to shepherding our
          congregation and helping each member grow in their walk with Christ.
          <span className="block mt-2 text-sm text-primary">
            Click on a card to see their biography!
          </span>
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pastors.map((pastor) => (
            <PastorCard key={pastor.name} pastor={pastor} />
          ))}
        </div>
      </div>
    </section>
  );
}

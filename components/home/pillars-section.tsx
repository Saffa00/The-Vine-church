import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  BookOpen,
  Users,
  HandHeart,
  Lightbulb,
  Shield,
  Target,
  Flame,
  Globe,
  Crown,
  Compass,
  Star,
} from "lucide-react"

const pillars = [
  { name: "Love", icon: Heart, description: "Walking in God's unconditional love" },
  { name: "Word", icon: BookOpen, description: "Grounded in biblical truth" },
  { name: "Fellowship", icon: Users, description: "Building authentic community" },
  { name: "Service", icon: HandHeart, description: "Serving God and others" },
  { name: "Wisdom", icon: Lightbulb, description: "Seeking divine guidance" },
  { name: "Faith", icon: Shield, description: "Trusting God completely" },
  { name: "Purpose", icon: Target, description: "Living with intention" },
  { name: "Passion", icon: Flame, description: "Fervent in spirit" },
  { name: "Mission", icon: Globe, description: "Reaching the nations" },
  { name: "Worship", icon: Crown, description: "Honoring God in all things" },
  { name: "Leadership", icon: Compass, description: "Developing godly leaders" },
  { name: "Excellence", icon: Star, description: "Giving our best to God" },
]

export function PillarsSection() {
  return (
    <section id="pillars" className="py-20 bg-secondary/20 corner-accent">
      <div className="container mx-auto px-4">
        <p className="mb-2 text-center text-sm font-medium uppercase tracking-widest text-primary">Our Foundation</p>
        <h2 className="mb-4 text-center font-serif text-3xl font-bold md:text-4xl text-balance">The 12 Pillars</h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground leading-relaxed">
          These twelve foundational principles guide our ministry and shape our community as we pursue God's purpose
          together.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Card key={pillar.name} className="group transition-all hover:shadow-md hover:border-primary/30">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-1 font-serif text-lg font-semibold">{pillar.name}</h3>
                  <p className="text-sm text-muted-foreground">{pillar.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

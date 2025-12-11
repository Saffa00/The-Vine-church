import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { SubNavigation } from "@/components/home/sub-navigation"
import { FounderSection } from "@/components/home/founder-section"
import { PastorsSection } from "@/components/home/pastors-section"
import { PillarsSection } from "@/components/home/pillars-section"
import { FeaturedEvent } from "@/components/home/featured-event"
import { MissionSection } from "@/components/home/mission-section"
import { UpcomingEventsSection } from "@/components/home/upcoming-events-section"
import { createClient } from "@/lib/supabase/server"

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch featured event
  const { data: featuredEvent } = await supabase
    .from("events")
    .select("*")
    .eq("is_featured", true)
    // .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true })
    .limit(1)
    .single()

  return (
    <div className="min-h-screen">
      <Navigation />
      <SubNavigation />
      <main>
        <HeroSection />
        <FounderSection />
        <PastorsSection />
        <PillarsSection />
        <UpcomingEventsSection />
        <FeaturedEvent event={featuredEvent} />
        <MissionSection />
      </main>
      <Footer />
    </div>
  )
}

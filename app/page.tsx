import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { StoryShowcase } from "@/components/landing/story-showcase"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/footer"
import { FloatingParticles } from "@/components/ui/floating-particles"

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingParticles count={40} />
      <Navbar user={user} />
      <HeroSection />
      <FeaturesSection />
      <StoryShowcase />
      <CTASection />
      <Footer />
    </main>
  )
}

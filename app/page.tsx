import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ActorsGrid } from "@/components/actors-grid"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ActorsGrid />
      <NewsletterSection />
      <Footer />
    </div>
  )
}

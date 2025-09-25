import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background with cinematic elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('/cinematic-film-equipment-camera-lights-dark-purple.jpg')`,
        }}
      />

      <div className="relative container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
          PERFORMANCE IS THE ESSENCE OF CINEMA
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          INTRODUCING THE MOST COMPREHENSIVE ONLINE CASTING PLATFORM
        </p>

        <div className="flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto mb-8">
          <div className="relative flex-1">
            <Input
              placeholder="Search for actors, skills, location..."
              className="h-12 pr-4 bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Button className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Search className="h-4 w-4 mr-2" />
            SEARCH
          </Button>
        </div>

        <div className="mb-8">
          <p className="text-sm text-muted-foreground mb-3">POPULAR SEARCHES</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["gender", "age", "build", "ethnicity", "country", "language", "rate", "distance"].map((tag) => (
              <Button
                key={tag}
                variant="outline"
                size="sm"
                className="text-xs border-border hover:border-primary hover:text-primary bg-transparent"
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>

        <div className="bg-primary text-primary-foreground py-3 px-6 rounded-lg inline-block">
          <p className="text-sm font-medium">
            Introducing AVATARS, an actor's NFT, representing actors and performers worldwide
          </p>
        </div>
      </div>
    </section>
  )
}

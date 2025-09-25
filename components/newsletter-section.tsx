import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export function NewsletterSection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background with cinematic elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/10 to-background" />
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url('/cinematic-film-equipment-dark-purple-background-ab.jpg')`,
        }}
      />

      <div className="relative container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">NEVER MISS A BEAT</h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              GET INDUSTRY NEWS, INSIGHTS, AND TIPS SENT RIGHT TO YOUR INBOX.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat.
            </p>
          </div>

          <div className="flex-1 max-w-md w-full">
            <Card className="p-6 bg-card border-border">
              <h3 className="text-xl font-semibold text-card-foreground mb-4 text-center">NEWSLETTER</h3>
              <div className="space-y-4">
                <Input
                  placeholder="Email address"
                  type="email"
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">SUBSCRIBE</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

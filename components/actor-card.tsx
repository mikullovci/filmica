"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, Share, Eye, MapPin, Calendar, Award, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Actor {
  name: string
  age: number
  location: string
  rating: number
  image: string
  bio?: string
  experience?: string
  skills?: string[]
  email?: string
  phone?: string
}

interface ActorCardProps {
  actor: Actor
  isFlipped?: boolean
  onFlip?: () => void
}

export function ActorCard({ actor, isFlipped = false, onFlip }: ActorCardProps) {
  return (
    <div className="relative h-80 w-full perspective-1000">
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        onClick={onFlip}
      >
        {/* Front of card */}
        <Card className="absolute inset-0 bg-card border-border overflow-hidden hover:border-primary/50 transition-colors group backface-hidden">
          <div className="relative">
            <img
              src={actor.image || "/placeholder.svg?height=192&width=256&query=professional headshot"}
              alt={actor.name}
              className="w-full h-48 object-cover"
            />
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="bg-background/80 text-foreground">
                Featured
              </Badge>
            </div>
          </div>

          <div className="p-4">
            <h3 className="font-semibold text-card-foreground mb-1">{actor.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">
              {actor.age} years • {actor.location}
            </p>

            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${i < Math.floor(actor.rating) ? "fill-primary text-primary" : "text-muted-foreground"}`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">{actor.rating}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:text-primary">
                  <Heart className="h-3 w-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:text-primary">
                  <Share className="h-3 w-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:text-primary">
                  <Eye className="h-3 w-3" />
                </Button>
              </div>
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs">
                View Profile
              </Button>
            </div>
          </div>
        </Card>

        {/* Back of card */}
        <Card className="absolute inset-0 bg-primary border-primary overflow-hidden rotate-y-180 backface-hidden">
          <div className="p-4 h-full flex flex-col text-primary-foreground">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">{actor.name}</h3>
              <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">
                Details
              </Badge>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span>{actor.location}</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4" />
                <span>{actor.age} years old</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Award className="h-4 w-4" />
                <span>{actor.experience || "5+ years experience"}</span>
              </div>

              {actor.bio && (
                <div className="text-sm">
                  <p className="font-medium mb-1">Bio:</p>
                  <p className="text-primary-foreground/90 text-xs leading-relaxed">
                    {actor.bio ||
                      "Passionate performer with extensive theater and film experience. Specializes in dramatic roles and character development."}
                  </p>
                </div>
              )}

              {actor.skills && (
                <div className="text-sm">
                  <p className="font-medium mb-1">Skills:</p>
                  <div className="flex flex-wrap gap-1">
                    {(actor.skills || ["Acting", "Voice", "Dance"]).map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-primary-foreground/20 text-primary-foreground text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <Mail className="h-3 w-3" />
                <span>{actor.email || `${actor.name.toLowerCase().replace(" ", ".")}@email.com`}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Phone className="h-3 w-3" />
                <span>{actor.phone || "+1 (555) 123-4567"}</span>
              </div>
            </div>

            <Button
              size="sm"
              variant="secondary"
              className="mt-3 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Contact Actor
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

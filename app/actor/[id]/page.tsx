"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Globe, Star, Heart, Share2, MessageCircle } from "lucide-react"

// Mock actor data - in a real app this would come from an API
const actorData = {
  id: "michelle-actor",
  name: "Michelle",
  location: "Los Angeles, CA",
  avatar: "/professional-actress-headshot.jpg",
  coverImage: "/cinematic-background-purple.jpg",
  biography:
    "Passionate actor with over 5 years of experience in theater, film, and television. Trained at the prestigious Acting Studio and have appeared in numerous productions including independent films, commercials, and stage performances. Known for versatility and dedication to craft.",
  skills: ["Drama", "Comedy", "Voice Acting", "Stage Combat", "Dancing"],
  experience: "5+ years",
  height: "5'6\"",
  weight: "130 lbs",
  eyeColor: "Brown",
  hairColor: "Dark Brown",
  phone: "+1 (555) 123-4567",
  email: "michelle@example.com",
  website: "www.michelle-actor.com",
  rating: 4.8,
  reviewCount: 24,
  completedProjects: 18,
  responseTime: "Within 2 hours",
  portfolio: [
    {
      id: 1,
      title: "Independent Film - Lead Role",
      image: "/film-scene-dramatic.jpg",
      type: "Film",
    },
    {
      id: 2,
      title: "Commercial - Brand Ambassador",
      image: "/commercial-shoot-professional.jpg",
      type: "Commercial",
    },
    {
      id: 3,
      title: "Theater Production - Supporting Role",
      image: "/theater-stage-performance.jpg",
      type: "Theater",
    },
    {
      id: 4,
      title: "Voice Over - Animation Character",
      image: "/voice-recording-studio.jpg",
      type: "Voice Over",
    },
  ],
}

export default function ActorPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 h-full flex items-end pb-8">
          <div className="flex items-end space-x-6">
            <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
              <AvatarImage src={actorData.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-2xl">
                {actorData.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="text-white pb-4">
              <h1 className="text-3xl font-bold mb-2">{actorData.name}</h1>
              <div className="flex items-center space-x-4 text-white/90">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{actorData.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{actorData.rating}</span>
                  <span>({actorData.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Actor Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="flex items-center space-x-2">
                <MessageCircle className="h-4 w-4" />
                <span>Contact Actor</span>
              </Button>
              <Button variant="outline" size="lg" className="flex items-center space-x-2 bg-transparent">
                <Heart className="h-4 w-4" />
                <span>Add to Favorites</span>
              </Button>
              <Button variant="outline" size="lg" className="flex items-center space-x-2 bg-transparent">
                <Share2 className="h-4 w-4" />
                <span>Share Profile</span>
              </Button>
            </div>

            {/* Biography */}
            <Card>
              <CardHeader>
                <CardTitle>About {actorData.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{actorData.biography}</p>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Skills & Specialties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {actorData.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Portfolio */}
            <Card>
              <CardHeader>
                <CardTitle>Portfolio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {actorData.portfolio.map((item) => (
                    <div key={item.id} className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-lg bg-muted aspect-video">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="text-white text-center">
                            <p className="font-semibold">{item.title}</p>
                            <p className="text-sm text-white/80">{item.type}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Stats and Contact */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Experience:</span>
                  <span className="font-medium">{actorData.experience}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Projects:</span>
                  <span className="font-medium">{actorData.completedProjects}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response Time:</span>
                  <span className="font-medium">{actorData.responseTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rating:</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{actorData.rating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Physical Attributes */}
            <Card>
              <CardHeader>
                <CardTitle>Physical Attributes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Height:</span>
                  <span className="font-medium">{actorData.height}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eye Color:</span>
                  <span className="font-medium">{actorData.eyeColor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hair Color:</span>
                  <span className="font-medium">{actorData.hairColor}</span>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{actorData.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{actorData.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{actorData.website}</span>
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle>Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Available for new projects</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">Currently accepting casting calls and auditions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

"use client"

import { ActorCard } from "@/components/actor-card"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const actors = [
  {
    name: "Marcus Johnson",
    age: 28,
    location: "New York",
    rating: 4.8,
    image: "/professional-headshot-black-male-actor.jpg",
    bio: "Versatile actor with extensive theater and film experience. Specializes in dramatic roles and character development.",
    experience: "8+ years experience",
    skills: ["Acting", "Voice Acting", "Stage Combat"],
    email: "marcus.johnson@email.com",
    phone: "+1 (555) 123-4567",
  },
  {
    name: "Sofia Chen",
    age: 24,
    location: "Los Angeles",
    rating: 4.9,
    image: "/professional-headshot-asian-female-actress.jpg",
    bio: "Rising star with a passion for indie films and contemporary theater. Known for emotional depth and authenticity.",
    experience: "5+ years experience",
    skills: ["Acting", "Dance", "Martial Arts"],
    email: "sofia.chen@email.com",
    phone: "+1 (555) 234-5678",
  },
  {
    name: "David Kim",
    age: 32,
    location: "Chicago",
    rating: 4.7,
    image: "/professional-headshot-asian-male-actor-glasses.jpg",
    bio: "Character actor with a knack for comedy and drama. Extensive background in improv and sketch comedy.",
    experience: "10+ years experience",
    skills: ["Acting", "Comedy", "Improv"],
    email: "david.kim@email.com",
    phone: "+1 (555) 345-6789",
  },
  {
    name: "Emma Rodriguez",
    age: 26,
    location: "Miami",
    rating: 4.8,
    image: "/professional-headshot-latina-female-actress.jpg",
    bio: "Bilingual actress fluent in English and Spanish. Passionate about representing diverse stories on screen.",
    experience: "6+ years experience",
    skills: ["Acting", "Voice", "Bilingual"],
    email: "emma.rodriguez@email.com",
    phone: "+1 (555) 456-7890",
  },
  {
    name: "James Wilson",
    age: 29,
    location: "Seattle",
    rating: 4.6,
    image: "/professional-headshot-white-male-actor-beard.jpg",
    bio: "Method actor with a focus on psychological realism. Trained at prestigious acting conservatories.",
    experience: "7+ years experience",
    skills: ["Acting", "Method Acting", "Voice"],
    email: "james.wilson@email.com",
    phone: "+1 (555) 567-8901",
  },
  {
    name: "Zara Okafor",
    age: 25,
    location: "Atlanta",
    rating: 4.9,
    image: "/professional-headshot-black-female-actress.jpg",
    bio: "Dynamic performer with roots in musical theater. Brings energy and authenticity to every role.",
    experience: "6+ years experience",
    skills: ["Acting", "Singing", "Dancing"],
    email: "zara.okafor@email.com",
    phone: "+1 (555) 678-9012",
  },
  {
    name: "Christian Moreau",
    age: 35,
    location: "Montreal",
    rating: 4.7,
    image: "/professional-headshot-white-male-actor-glasses-bea.jpg",
    bio: "Seasoned actor with international experience. Fluent in French and English with classical training.",
    experience: "12+ years experience",
    skills: ["Acting", "Classical Theater", "Bilingual"],
    email: "christian.moreau@email.com",
    phone: "+1 (555) 789-0123",
  },
  {
    name: "Priya Sharma",
    age: 27,
    location: "Toronto",
    rating: 4.8,
    image: "/professional-headshot-indian-female-actress.jpg",
    bio: "Classically trained actress with a modern sensibility. Passionate about bridging cultural narratives.",
    experience: "7+ years experience",
    skills: ["Acting", "Classical Dance", "Voice"],
    email: "priya.sharma@email.com",
    phone: "+1 (555) 890-1234",
  },
  {
    name: "Alex Thompson",
    age: 31,
    location: "Vancouver",
    rating: 4.5,
    image: "/professional-headshot-white-male-actor.jpg",
    bio: "Versatile performer comfortable in both leading and character roles. Strong background in physical theater.",
    experience: "9+ years experience",
    skills: ["Acting", "Physical Theater", "Stunt Work"],
    email: "alex.thompson@email.com",
    phone: "+1 (555) 901-2345",
  },
  {
    name: "Maya Patel",
    age: 23,
    location: "San Francisco",
    rating: 4.9,
    image: "/professional-headshot-indian-female-actress-young.jpg",
    bio: "Fresh talent with a natural screen presence. Graduate of top acting programs with focus on contemporary work.",
    experience: "3+ years experience",
    skills: ["Acting", "Voice Acting", "Motion Capture"],
    email: "maya.patel@email.com",
    phone: "+1 (555) 012-3456",
  },
  {
    name: "Luis Garcia",
    age: 30,
    location: "Austin",
    rating: 4.6,
    image: "/professional-headshot-latino-male-actor.jpg",
    bio: "Character actor with a specialty in westerns and period pieces. Skilled horseman and marksman.",
    experience: "8+ years experience",
    skills: ["Acting", "Horseback Riding", "Firearms"],
    email: "luis.garcia@email.com",
    phone: "+1 (555) 123-4567",
  },
  {
    name: "Aisha Johnson",
    age: 28,
    location: "Detroit",
    rating: 4.8,
    image: "/professional-headshot-black-female-actress-profess.jpg",
    bio: "Award-winning actress with a focus on socially conscious storytelling. Strong advocate for representation.",
    experience: "7+ years experience",
    skills: ["Acting", "Directing", "Writing"],
    email: "aisha.johnson@email.com",
    phone: "+1 (555) 234-5678",
  },
]

export function ActorsGrid() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null)

  const handleCardFlip = (index: number) => {
    // If clicking the same card, unflip it; otherwise flip the new one
    setFlippedCard(flippedCard === index ? null : index)
  }

  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          <FilterSidebar />

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {actors.map((actor, index) => (
                <ActorCard
                  key={index}
                  actor={actor}
                  isFlipped={flippedCard === index}
                  onFlip={() => handleCardFlip(index)}
                />
              ))}
            </div>

            <div className="flex justify-center">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">Next Page</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Save, Eye, MapPin, Calendar, Phone, Mail, Globe } from "lucide-react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import Link from "next/link"

interface ProfileData {
  name: string
  email: string
  phone: string
  location: string
  dateOfBirth: string
  website: string
  biography: string
  avatar: string
  skills: string[]
  experience: string
  height: string
  weight: string
  eyeColor: string
  hairColor: string
}

export default function ProfilePage() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState<ProfileData>({
    name: user?.name || "",
    email: user?.email || "",
    phone: "+1 (555) 123-4567",
    location: "Los Angeles, CA",
    dateOfBirth: "1990-05-15",
    website: "www.michelle-actor.com",
    biography:
      "Passionate actor with over 5 years of experience in theater, film, and television. Trained at the prestigious Acting Studio and have appeared in numerous productions including independent films, commercials, and stage performances. Known for versatility and dedication to craft.",
    avatar: user?.avatar || "/placeholder.svg",
    skills: ["Drama", "Comedy", "Voice Acting", "Stage Combat", "Dancing"],
    experience: "5+ years",
    height: "5'6\"",
    weight: "130 lbs",
    eyeColor: "Brown",
    hairColor: "Dark Brown",
  })

  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    // Save profile data
    console.log("[v0] Saving profile:", profileData)
    setIsEditing(false)
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setProfileData((prev) => ({ ...prev, avatar: result }))
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col">
        <DashboardHeader />

        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-foreground">Profile</h1>
              <div className="flex items-center space-x-3">
                <Link href="/actor/michelle-actor">
                  <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                    <Eye className="h-4 w-4" />
                    <span>Visit your Actor's Page</span>
                  </Button>
                </Link>
                {isEditing ? (
                  <div className="flex space-x-2">
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSave} className="flex items-center space-x-2">
                      <Save className="h-4 w-4" />
                      <span>Save Changes</span>
                    </Button>
                  </div>
                ) : (
                  <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Profile Image and Basic Info */}
              <div className="space-y-6">
                {/* Profile Image */}
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Photo</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center space-y-4">
                    <div className="relative">
                      <Avatar className="h-32 w-32">
                        <AvatarImage src={profileData.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-2xl">
                          {profileData.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      {isEditing && (
                        <label className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary/90">
                          <Camera className="h-4 w-4" />
                          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                      )}
                    </div>
                    <div className="text-center">
                      <h3 className="font-semibold text-lg">{profileData.name}</h3>
                      <p className="text-muted-foreground">{profileData.location}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experience:</span>
                      <span className="font-medium">{profileData.experience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Height:</span>
                      <span className="font-medium">{profileData.height}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Eye Color:</span>
                      <span className="font-medium">{profileData.eyeColor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Hair Color:</span>
                      <span className="font-medium">{profileData.hairColor}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Detailed Information */}
              <div className="lg:col-span-2 space-y-6">
                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <div className="relative">
                          <Input
                            id="name"
                            value={profileData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            disabled={!isEditing}
                            className="bg-background"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            value={profileData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            disabled={!isEditing}
                            className="pl-10 bg-background"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="phone"
                            value={profileData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            disabled={!isEditing}
                            className="pl-10 bg-background"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="location"
                            value={profileData.location}
                            onChange={(e) => handleInputChange("location", e.target.value)}
                            disabled={!isEditing}
                            className="pl-10 bg-background"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={profileData.dateOfBirth}
                            onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                            disabled={!isEditing}
                            className="pl-10 bg-background"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="website"
                            value={profileData.website}
                            onChange={(e) => handleInputChange("website", e.target.value)}
                            disabled={!isEditing}
                            className="pl-10 bg-background"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Physical Attributes */}
                <Card>
                  <CardHeader>
                    <CardTitle>Physical Attributes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="height">Height</Label>
                        <Input
                          id="height"
                          value={profileData.height}
                          onChange={(e) => handleInputChange("height", e.target.value)}
                          disabled={!isEditing}
                          className="bg-background"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="weight">Weight</Label>
                        <Input
                          id="weight"
                          value={profileData.weight}
                          onChange={(e) => handleInputChange("weight", e.target.value)}
                          disabled={!isEditing}
                          className="bg-background"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="eyeColor">Eye Color</Label>
                        <Input
                          id="eyeColor"
                          value={profileData.eyeColor}
                          onChange={(e) => handleInputChange("eyeColor", e.target.value)}
                          disabled={!isEditing}
                          className="bg-background"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="hairColor">Hair Color</Label>
                        <Input
                          id="hairColor"
                          value={profileData.hairColor}
                          onChange={(e) => handleInputChange("hairColor", e.target.value)}
                          disabled={!isEditing}
                          className="bg-background"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Biography */}
                <Card>
                  <CardHeader>
                    <CardTitle>Biography</CardTitle>
                    <p className="text-sm text-muted-foreground">This will be displayed on your public Actor's Page</p>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={profileData.biography}
                      onChange={(e) => handleInputChange("biography", e.target.value)}
                      disabled={!isEditing}
                      rows={6}
                      className="bg-background resize-none"
                      placeholder="Tell casting directors about your experience, training, and what makes you unique as an actor..."
                    />
                  </CardContent>
                </Card>

                {/* Skills */}
                <Card>
                  <CardHeader>
                    <CardTitle>Skills & Specialties</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                      {isEditing && (
                        <Button variant="outline" size="sm" className="rounded-full bg-transparent">
                          + Add Skill
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

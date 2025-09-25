"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const assistanceLinks = [
  "Creator Tips for Digital Assets",
  "Expert Advice for Digital Creations",
  "Essential Creation Tutorials",
  "Mastering Digital Artworks",
  "Development Guide",
  "Best Practices",
]

export function DashboardAssistance() {
  return (
    <Card className="bg-muted border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-muted-foreground text-base font-medium bg-muted-foreground/20 px-3 py-2 rounded">
          Assistance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {assistanceLinks.map((link, index) => (
          <Button
            key={index}
            variant="link"
            className="text-blue-500 hover:text-blue-600 p-0 h-auto font-normal text-sm justify-start"
          >
            {link}
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}

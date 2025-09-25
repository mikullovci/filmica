"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const newsItems = [
  {
    date: "February 15",
    content:
      "Lorem ipsum dolor sit amet consectetur. Vivamus pretium pulvinar sodales nulla vulputate venenatis in eget nibh. Nulla placeat convallis aliquam blandit.",
    link: "Aenean.",
  },
  {
    date: "January 29",
    content:
      "Lorem ipsum dolor sit amet consectetur. Vivamus pretium pulvinar sodales nulla vulputate venenatis in eget nibh. Nulla placeat convallis aliquam blandit.",
    link: "Aenean.",
  },
  {
    date: "January 29",
    content:
      "Lorem ipsum dolor sit amet consectetur. Vivamus pretium pulvinar sodales nulla vulputate venenatis in eget nibh. Nulla placeat convallis aliquam blandit.",
    link: "Aenean.",
  },
]

export function DashboardNews() {
  return (
    <Card className="bg-red-500 text-white border-0">
      <CardHeader className="pb-3">
        <CardTitle className="text-white text-base font-medium">News</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {newsItems.map((item, index) => (
          <div key={index} className="space-y-2">
            <p className="text-white font-medium text-sm">{item.date}</p>
            <p className="text-white/90 text-xs leading-relaxed">{item.content}</p>
            <Button variant="link" className="text-white hover:text-white/80 p-0 h-auto font-normal underline text-xs">
              {item.link}
            </Button>
            {index < newsItems.length - 1 && <div className="border-t border-white/20 pt-2" />}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

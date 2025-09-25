"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* This week's stats */}
      <Card className="bg-green-500 text-white border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-base font-medium">This week's stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-white/90">You have earned</span>
            <span className="text-white font-semibold">$45.5</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/90">You have sold</span>
            <span className="text-white font-semibold">2 items</span>
          </div>
        </CardContent>
      </Card>

      {/* Available earnings */}
      <Card className="bg-green-500 text-white border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-base font-medium">Available earnings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-white/90">Your available balance</span>
            <span className="text-white font-semibold text-lg">$102.5</span>
          </div>
          <Button variant="link" className="text-white hover:text-white/80 p-0 h-auto font-normal underline">
            Withdraw funds
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DashboardDeals() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* New Offers */}
      <Card className="bg-blue-400 text-white border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-base font-medium">New Offers received</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-white/90 text-sm">Check your latest casting opportunities</p>
        </CardContent>
      </Card>

      {/* Your Deals */}
      <Card className="bg-blue-400 text-white border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-base font-medium">Your Deals accepted</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-white/90 text-sm">There are no deals available at this time.</p>
        </CardContent>
      </Card>
    </div>
  )
}

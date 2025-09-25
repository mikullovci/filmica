"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardStats } from "@/components/dashboard-stats"
import { DashboardDeals } from "@/components/dashboard-deals"
import { DashboardNews } from "@/components/dashboard-news"
import { DashboardAssistance } from "@/components/dashboard-assistance"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <DashboardHeader />

        {/* Dashboard Content */}
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Column - Stats and Deals */}
            <div className="lg:col-span-3 space-y-6">
              <DashboardStats />
              <DashboardDeals />

              {/* Placeholder Content Area */}
              <div className="bg-muted/30 rounded-lg h-64 flex items-center justify-center">
                <p className="text-muted-foreground">Content area - Portfolio showcase coming soon</p>
              </div>

              {/* Bottom Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted/30 rounded-lg h-32 flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">Analytics</p>
                </div>
                <div className="bg-muted/30 rounded-lg h-32 flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">Recent Activity</p>
                </div>
                <div className="bg-muted/30 rounded-lg h-32 flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">Quick Actions</p>
                </div>
              </div>
            </div>

            {/* Right Column - News and Assistance */}
            <div className="space-y-6">
              <DashboardNews />
              <DashboardAssistance />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

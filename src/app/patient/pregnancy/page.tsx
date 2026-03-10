'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Baby, Calendar, BookOpen, Headphones, Video, Building2, MessageCircle, TrendingUp, Trophy } from "lucide-react"

export default function PatientPregnancy() {
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Pregnancy Tracking</h1>
          <p className="text-muted-foreground">Monitor your pregnancy journey and baby's development</p>
        </div>

        {/* Pregnancy Status */}
        <div className="bg-card p-6 rounded-lg border border-border mb-8">
          <h2 className="text-xl font-semibold mb-4">Current Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Baby className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary">Not Pregnant</div>
              <div className="text-sm text-muted-foreground">Current status</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">28 days</div>
              <div className="text-sm text-muted-foreground">Cycle length</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-8 w-8 text-success" />
              </div>
              <div className="text-2xl font-bold text-success">Fertile</div>
              <div className="text-sm text-muted-foreground">Fertility status</div>
            </div>
          </div>
        </div>

        {/* Pregnancy Planning */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-card p-6 rounded-lg border border-border">
            <h2 className="text-xl font-semibold mb-4">Pregnancy Planning</h2>
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-medium mb-2">Ovulation Tracking</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Track your ovulation cycle to optimize conception timing
                </p>
                <button className="text-sm text-primary hover:underline">Start Tracking →</button>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-medium mb-2">Fertility Tips</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Get personalized advice for improving fertility
                </p>
                <button className="text-sm text-primary hover:underline">View Tips →</button>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-medium mb-2">Health Preparation</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Prepare your body for a healthy pregnancy
                </p>
                <button className="text-sm text-primary hover:underline">Learn More →</button>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <h2 className="text-xl font-semibold mb-4">Educational Resources</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Understanding Fertility</h3>
                  <p className="text-sm text-muted-foreground mb-2">Comprehensive guide to reproductive health</p>
                  <button className="text-sm text-primary hover:underline">Read more →</button>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Headphones className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Pregnancy Nutrition</h3>
                  <p className="text-sm text-muted-foreground mb-2">Audio guide • 8 minutes</p>
                  <button className="text-sm text-primary hover:underline">Listen now →</button>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Video className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Prenatal Care Basics</h3>
                  <p className="text-sm text-muted-foreground mb-2">Video series • 12 episodes</p>
                  <button className="text-sm text-primary hover:underline">Watch now →</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-card p-6 rounded-lg border border-border">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors text-left">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium mb-1">Log Cycle Data</div>
                  <div className="text-sm text-muted-foreground">Track your menstrual cycle</div>
                </div>
              </div>
            </button>
            <button className="p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors text-left">
              <div className="flex items-center space-x-3">
                <Building2 className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium mb-1">Find Fertility Clinic</div>
                  <div className="text-sm text-muted-foreground">Locate specialized care</div>
                </div>
              </div>
            </button>
            <button className="p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors text-left">
              <div className="flex items-center space-x-3">
                <MessageCircle className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium mb-1">Chat with Expert</div>
                  <div className="text-sm text-muted-foreground">Get professional advice</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

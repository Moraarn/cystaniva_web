'use client'

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { QuickStats } from "@/components/dashboard/patient/quick-stats"
import { RecentSymptoms } from "@/components/dashboard/patient/recent-symptoms"
import { MenstrualCycle } from "@/components/dashboard/patient/menstrual-cycle"
import { AIHealthCheck } from "@/components/dashboard/patient/ai-health-check"
import { EducationalContent } from "@/components/dashboard/patient/educational-content"

export default function PatientDashboard() {
  const [showSymptomForm, setShowSymptomForm] = useState(false)
  
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  const stats = {
    cycleDay: 12,
    cycleLength: 28,
    riskStatus: "Low Risk",
    lastCheck: "2 days ago",
    symptoms: {
      count: 2,
      list: "Mild cramps, Bloating"
    },
    nextCheck: "3 Days"
  }

  const symptoms = [
    {
      id: "1",
      name: "Mild Pelvic Pain",
      severity: "moderate" as const,
      when: "2 days ago",
      duration: "3 hours"
    },
    {
      id: "2",
      name: "Bloating",
      severity: "mild" as const,
      when: "3 days ago",
      duration: "1 day"
    }
  ]

  const content = [
    {
      id: "1",
      title: "Understanding Ovulation Signs",
      description: "Learn to track your body's natural signals",
      type: "article" as const,
      icon: "📚"
    },
    {
      id: "2",
      title: "Managing Period Pain Naturally",
      description: "Audio guide • 5 minutes",
      type: "audio" as const,
      duration: "5 minutes",
      icon: "🎧"
    }
  ]

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, Sarah!</h1>
          <p className="text-muted-foreground">Here's your health overview for today</p>
        </div>

        {/* Quick Stats */}
        <QuickStats stats={stats} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Symptoms */}
            <RecentSymptoms 
              symptoms={symptoms} 
              onLogNewSymptom={() => setShowSymptomForm(true)} 
            />

            {/* Menstrual Cycle Overview */}
            <MenstrualCycle
              currentDay={12}
              cycleLength={28}
              lastPeriod="12 days ago"
              ovulation="In 2 days"
              nextPeriod="In 16 days"
            />

            {/* Educational Content */}
            <EducationalContent 
              content={content}
              onContentClick={(item) => console.log("Content clicked:", item)}
            />
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-6">
            {/* AI Health Check */}
            <AIHealthCheck
              riskStatus="Low Risk"
              lastCheck="2 days ago"
              onRunNewCheck={() => console.log("Running new check")}
            />

            {/* Quick Actions */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">🏥 Find Nearby Clinics</div>
                  <div className="text-sm text-muted-foreground">Locate healthcare providers</div>
                </button>
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">⚙️ Update Health Profile</div>
                  <div className="text-sm text-muted-foreground">Keep your information current</div>
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Notifications</h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <div className="text-sm font-medium">Period reminder</div>
                    <div className="text-xs text-muted-foreground">Your next period is expected in 16 days</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-muted rounded-full mt-2"></div>
                  <div>
                    <div className="text-sm font-medium">Health tip</div>
                    <div className="text-xs text-muted-foreground">Stay hydrated during your cycle</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Symptom Form Modal */}
        {showSymptomForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-lg border border-border p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">Log New Symptom</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Symptom Name</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g., Headache, Nausea"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Severity</label>
                  <select className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option value="mild">Mild</option>
                    <option value="moderate">Moderate</option>
                    <option value="severe">Severe</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Duration</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g., 2 hours, 1 day"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Notes (optional)</label>
                  <textarea
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows={3}
                    placeholder="Additional details..."
                  />
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowSymptomForm(false)}
                  className="flex-1 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium hover:bg-secondary/90 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowSymptomForm(false)}
                  className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Save Symptom
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

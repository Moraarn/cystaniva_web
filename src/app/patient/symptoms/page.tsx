'use client'

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Plus, Calendar, Clock, AlertTriangle } from "lucide-react"

export default function PatientSymptoms() {
  const [showAddForm, setShowAddForm] = useState(false)
  
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  const symptoms = [
    {
      id: 1,
      name: "Mild Pelvic Pain",
      severity: "moderate",
      date: "2024-03-10",
      time: "14:30",
      duration: "3 hours",
      notes: "Felt during afternoon, manageable with pain relievers"
    },
    {
      id: 2,
      name: "Bloating",
      severity: "mild",
      date: "2024-03-09",
      time: "10:00",
      duration: "1 day",
      notes: "Started in the morning, still present"
    },
    {
      id: 3,
      name: "Headache",
      severity: "mild",
      date: "2024-03-08",
      time: "18:00",
      duration: "4 hours",
      notes: "Likely stress-related, resolved with rest"
    }
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "mild": return "bg-green-100 text-green-800"
      case "moderate": return "bg-yellow-100 text-yellow-800"
      case "severe": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Symptom Tracker</h1>
            <p className="text-muted-foreground">Track and monitor your health symptoms</p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Log Symptom
          </Button>
        </div>

        {/* Symptom Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">This Week</span>
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">3</div>
            <div className="text-sm text-muted-foreground">Symptoms logged</div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Most Common</span>
              <AlertTriangle className="h-5 w-5 text-warning" />
            </div>
            <div className="text-2xl font-bold text-foreground">Bloating</div>
            <div className="text-sm text-muted-foreground">2 occurrences</div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Avg Duration</span>
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">2.7 hrs</div>
            <div className="text-sm text-muted-foreground">Average duration</div>
          </div>
        </div>

        {/* Symptoms List */}
        <div className="bg-card rounded-lg border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold">Recent Symptoms</h2>
          </div>
          <div className="divide-y divide-border">
            {symptoms.map((symptom) => (
              <div key={symptom.id} className="p-6 hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium text-lg">{symptom.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(symptom.severity)}`}>
                        {symptom.severity}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <span>{symptom.date}</span>
                      <span>•</span>
                      <span>{symptom.time}</span>
                      <span>•</span>
                      <span>Duration: {symptom.duration}</span>
                    </div>
                    {symptom.notes && (
                      <p className="text-sm text-muted-foreground">{symptom.notes}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Symptom Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-lg border border-border p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">Log New Symptom</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Symptom Name</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="e.g., Headache, Nausea"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Severity</label>
                  <select className="w-full p-3 border rounded-md">
                    <option value="mild">Mild</option>
                    <option value="moderate">Moderate</option>
                    <option value="severe">Severe</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Duration</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="e.g., 2 hours, 1 day"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Notes (optional)</label>
                  <textarea
                    className="w-full p-3 border rounded-md"
                    rows={3}
                    placeholder="Additional details..."
                  />
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1"
                >
                  Save Symptom
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

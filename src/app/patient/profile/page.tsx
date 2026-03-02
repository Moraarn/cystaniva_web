'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout"

export default function PatientProfile() {
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Health Profile</h1>
          <p className="text-muted-foreground">Manage your personal health information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Full Name</label>
                  <p className="text-foreground">Sarah Johnson</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Date of Birth</label>
                  <p className="text-foreground">March 15, 1995</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
                  <p className="text-foreground">sarah.johnson@email.com</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Phone</label>
                  <p className="text-foreground">+254 712 345 678</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Emergency Contact</label>
                  <p className="text-foreground">+254 711 234 567</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Blood Type</label>
                  <p className="text-foreground">O+</p>
                </div>
              </div>
            </div>

            {/* Medical History */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Medical History</h2>
              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-medium mb-2">Known Conditions</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Irregular menstrual cycles</li>
                    <li>• Occasional migraines</li>
                  </ul>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-medium mb-2">Medications</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Iron supplements (daily)</li>
                    <li>• Pain relievers (as needed)</li>
                  </ul>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-medium mb-2">Allergies</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Penicillin</li>
                    <li>• Dust mites</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Edit Profile
                </button>
                <button className="w-full bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium hover:bg-secondary/90 transition-colors">
                  Download Medical Records
                </button>
                <button className="w-full bg-muted text-muted-foreground px-4 py-2 rounded-lg font-medium hover:bg-muted/90 transition-colors">
                  Share with Doctor
                </button>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Privacy Settings</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Share data with clinicians</span>
                  <input type="checkbox" className="rounded" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Receive health reminders</span>
                  <input type="checkbox" className="rounded" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Anonymous data sharing</span>
                  <input type="checkbox" className="rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

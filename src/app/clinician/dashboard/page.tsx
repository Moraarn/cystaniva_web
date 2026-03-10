'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ClinicianStats } from "@/components/dashboard/clinician/clinician-stats"
import { AlertBanner } from "@/components/dashboard/clinician/alert-banner"
import { HighRiskPatients } from "@/components/dashboard/clinician/high-risk-patients"
import { PatientActivity } from "@/components/dashboard/clinician/patient-activity"
import { AIAssessments } from "@/components/dashboard/clinician/ai-assessments"
import { UpcomingAppointments } from "@/components/dashboard/clinician/upcoming-appointments"
import { FileText, BarChart3, Building2, Pill } from "lucide-react"

export default function ClinicianDashboard() {
  const mockUser = {
    name: "Dr. Michael Chen",
    role: "doctor"
  }

  const stats = {
    totalPatients: 247,
    patientGrowth: "+12 this month",
    highRisk: 3,
    pendingReviews: 18,
    appointments: 8
  }

  const highRiskPatients = [
    {
      id: "1",
      initials: "AK",
      name: "Amina K., 28",
      age: 28,
      condition: "Ovarian cyst suspicion • Severe pain",
      severity: "urgent" as const,
      lastAssessment: "2 hours ago"
    },
    {
      id: "2",
      initials: "SJ",
      name: "Sarah J., 32",
      age: 32,
      condition: "Irregular bleeding • Pregnancy complications",
      severity: "soon" as const,
      lastAssessment: "5 hours ago"
    },
    {
      id: "3",
      initials: "LM",
      name: "Grace M., 24",
      age: 24,
      condition: "Menstrual disorder • Anemia risk",
      severity: "soon" as const,
      lastAssessment: "1 day ago"
    }
  ]

  const patientActivities = [
    {
      id: "1",
      patientName: "Fatima A.",
      activity: "completed symptom log",
      details: "Mild cramping, regular cycle • 30 min ago",
      riskLevel: "Low Risk" as const,
      timeAgo: "30 min ago",
      statusColor: "success" as const
    },
    {
      id: "2",
      patientName: "Miriam K.",
      activity: "reported new symptoms",
      details: "Bloating, fatigue • 2 hours ago",
      riskLevel: "Medium Risk" as const,
      timeAgo: "2 hours ago",
      statusColor: "warning" as const
    },
    {
      id: "3",
      patientName: "Esther W.",
      activity: "pregnancy update",
      details: "Week 24, normal vitals • 3 hours ago",
      riskLevel: "Low Risk" as const,
      timeAgo: "3 hours ago",
      statusColor: "success" as const
    }
  ]

  const aiAssessments = [
    {
      id: "1",
      patientName: "Amina K.",
      assessmentType: "Ovarian cyst risk analysis",
      riskLevel: "High" as const,
      confidence: 94,
      completedAt: "2 hours ago"
    },
    {
      id: "2",
      patientName: "Sarah J.",
      assessmentType: "Pregnancy complication screening",
      riskLevel: "Medium" as const,
      confidence: 87,
      completedAt: "5 hours ago"
    },
    {
      id: "3",
      patientName: "Grace M.",
      assessmentType: "Menstrual disorder evaluation",
      riskLevel: "Low" as const,
      confidence: 92,
      completedAt: "1 day ago"
    }
  ]

  const appointments = [
    {
      id: "1",
      patientName: "Amina K.",
      time: "09:00",
      type: "Follow-up",
      status: "urgent" as const
    },
    {
      id: "2",
      patientName: "Sarah J.",
      time: "10:30",
      type: "Consultation",
      status: "pending" as const
    },
    {
      id: "3",
      patientName: "Grace M.",
      time: "14:00",
      type: "Initial Visit",
      status: "confirmed" as const
    }
  ]

  const handleReviewAlerts = () => {
    console.log("Reviewing alerts...")
  }

  const handleReviewPatient = (patientId: string) => {
    console.log("Reviewing patient:", patientId)
  }

  const handleViewAllPatients = () => {
    console.log("Viewing all patients...")
  }

  const handleReviewAssessment = (assessmentId: string) => {
    console.log("Reviewing assessment:", assessmentId)
  }

  const handleViewAppointment = (appointmentId: string) => {
    console.log("Viewing appointment:", appointmentId)
  }

  const handleViewSchedule = () => {
    console.log("Viewing full schedule...")
  }

  return (
    <DashboardLayout userRole="doctor" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dr. Michael Chen</h1>
          <p className="text-muted-foreground">Obstetrics & Gynecology • Nairobi Women's Hospital</p>
        </div>

        {/* Alert Banner */}
        <AlertBanner 
          highRiskCount={stats.highRisk} 
          onReviewAlerts={handleReviewAlerts} 
        />

        {/* Quick Stats */}
        <ClinicianStats stats={stats} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            {/* High Risk Patients */}
            <HighRiskPatients 
              patients={highRiskPatients}
              onReviewPatient={handleReviewPatient}
              onViewAll={handleViewAllPatients}
            />

            {/* Recent Patient Activity */}
            <PatientActivity activities={patientActivities} />

            {/* Regional Analytics */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Regional Health Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">142</div>
                  <div className="text-sm text-muted-foreground">Active Patients</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-warning">18</div>
                  <div className="text-sm text-muted-foreground">Need Review</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-success">89%</div>
                  <div className="text-sm text-muted-foreground">Follow-up Rate</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">4.2</div>
                  <div className="text-sm text-muted-foreground">Avg. Risk Score</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            <UpcomingAppointments 
              appointments={appointments}
              onViewAppointment={handleViewAppointment}
            />

            {/* Quick Actions */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Add Patient Note</div>
                      <div className="text-sm text-muted-foreground">Update patient records</div>
                    </div>
                  </div>
                </button>
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Generate Report</div>
                      <div className="text-sm text-muted-foreground">Export patient data</div>
                    </div>
                  </div>
                </button>
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Create Referral</div>
                      <div className="text-sm text-muted-foreground">Refer to specialist</div>
                    </div>
                  </div>
                </button>
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="flex items-center space-x-3">
                    <Pill className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Prescribe Treatment</div>
                      <div className="text-sm text-muted-foreground">Update treatment plan</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* AI Assessment Queue */}
            <AIAssessments 
              assessments={aiAssessments}
              onReviewAssessment={handleReviewAssessment}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

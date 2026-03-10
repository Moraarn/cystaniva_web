'use client'

import { User } from "lucide-react"

interface Patient {
  id: string
  initials: string
  name: string
  age: number
  condition: string
  severity: "urgent" | "soon"
  lastAssessment: string
}

interface HighRiskPatientsProps {
  patients: Patient[]
  onReviewPatient: (patientId: string) => void
  onViewAll: () => void
}

export function HighRiskPatients({ patients, onReviewPatient, onViewAll }: HighRiskPatientsProps) {
  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "urgent":
        return {
          bg: "bg-danger/10",
          border: "border-danger/20",
          textColor: "text-danger",
          avatarBg: "bg-danger"
        }
      case "soon":
        return {
          bg: "bg-warning/10",
          border: "border-warning/20",
          textColor: "text-warning",
          avatarBg: "bg-warning"
        }
      default:
        return {
          bg: "bg-muted/50",
          border: "border-border",
          textColor: "text-muted-foreground",
          avatarBg: "bg-muted"
        }
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">High-Risk Patients</h2>
        <button className="text-sm text-primary hover:underline" onClick={onViewAll}>
          View All
        </button>
      </div>
      <div className="space-y-4">
        {patients.map((patient) => {
          const styles = getSeverityStyles(patient.severity)
          return (
            <div
              key={patient.id}
              className={`flex items-center justify-between p-4 ${styles.bg} border ${styles.border} rounded-lg`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 ${styles.avatarBg} rounded-full flex items-center justify-center`}>
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-medium">{patient.name}</div>
                  <div className="text-sm text-muted-foreground">{patient.condition}</div>
                  <div className={`text-xs ${styles.textColor} mt-1`}>
                    Last assessment: {patient.lastAssessment}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-medium ${styles.textColor}`}>
                  {patient.severity === "urgent" ? "Urgent" : "Soon"}
                </div>
                <button
                  className="text-sm text-primary hover:underline mt-1"
                  onClick={() => onReviewPatient(patient.id)}
                >
                  Review →
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

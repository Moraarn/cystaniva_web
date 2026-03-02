'use client'

import { Button } from "@/components/ui/button"
import { AlertTriangle, CheckCircle } from "lucide-react"

interface Symptom {
  id: string
  name: string
  severity: "mild" | "moderate" | "severe"
  when: string
  duration: string
}

interface RecentSymptomsProps {
  symptoms: Symptom[]
  onLogNewSymptom: () => void
}

export function RecentSymptoms({ symptoms, onLogNewSymptom }: RecentSymptomsProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "mild": return "text-success"
      case "moderate": return "text-warning"
      case "severe": return "text-danger"
      default: return "text-muted-foreground"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "mild": return <CheckCircle className="h-2 w-2" />
      case "moderate": return <AlertTriangle className="h-2 w-2" />
      case "severe": return <AlertTriangle className="h-2 w-2" />
      default: return <div className="h-2 w-2 rounded-full bg-muted-foreground" />
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h2 className="text-xl font-semibold mb-4">Recent Symptoms</h2>
      <div className="space-y-4">
        {symptoms.map((symptom) => (
          <div key={symptom.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-2 h-2 rounded-full ${getSeverityColor(symptom.severity)}`}>
                {getSeverityIcon(symptom.severity)}
              </div>
              <div>
                <div className="font-medium">{symptom.name}</div>
                <div className="text-sm text-muted-foreground">{symptom.when} • Duration: {symptom.duration}</div>
              </div>
            </div>
            <span className={`text-sm font-medium capitalize ${getSeverityColor(symptom.severity)}`}>
              {symptom.severity}
            </span>
          </div>
        ))}
      </div>
      <Button onClick={onLogNewSymptom} className="mt-4 w-full">
        Log New Symptom
      </Button>
    </div>
  )
}

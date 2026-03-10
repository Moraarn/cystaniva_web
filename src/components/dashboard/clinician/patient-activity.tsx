'use client'

import { Circle } from "lucide-react"

interface ActivityItem {
  id: string
  patientName: string
  activity: string
  details: string
  riskLevel: "Low Risk" | "Medium Risk" | "High Risk"
  timeAgo: string
  statusColor: "success" | "warning" | "danger"
}

interface PatientActivityProps {
  activities: ActivityItem[]
}

export function PatientActivity({ activities }: PatientActivityProps) {
  const getStatusColor = (color: string) => {
    switch (color) {
      case "success": return "text-success"
      case "warning": return "text-warning"
      case "danger": return "text-danger"
      default: return "text-muted-foreground"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low Risk": return "text-success"
      case "Medium Risk": return "text-warning"
      case "High Risk": return "text-danger"
      default: return "text-muted-foreground"
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h2 className="text-xl font-semibold mb-4">Recent Patient Activity</h2>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Circle className={`h-2 w-2 fill-current ${getStatusColor(activity.statusColor)}`} />
              <div>
                <div className="font-medium">{activity.patientName} {activity.activity}</div>
                <div className="text-sm text-muted-foreground">{activity.details}</div>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-sm ${getRiskColor(activity.riskLevel)}`}>
                {activity.riskLevel}
              </span>
              <div className="text-xs text-muted-foreground mt-1">{activity.timeAgo}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

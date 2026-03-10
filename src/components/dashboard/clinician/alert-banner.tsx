'use client'

import { AlertTriangle } from "lucide-react"

interface AlertBannerProps {
  highRiskCount: number
  onReviewAlerts: () => void
}

export function AlertBanner({ highRiskCount, onReviewAlerts }: AlertBannerProps) {
  return (
    <div className="bg-danger/10 border border-danger/20 rounded-lg p-4">
      <div className="flex items-center space-x-3">
        <AlertTriangle className="h-6 w-6 text-danger" />
        <div>
          <div className="font-semibold text-danger">{highRiskCount} High-Risk Patients Require Attention</div>
          <div className="text-sm text-muted-foreground">Review urgent cases and update treatment plans</div>
        </div>
        <button 
          className="ml-auto bg-danger text-white px-4 py-2 rounded-lg font-medium hover:bg-danger/90 transition-colors"
          onClick={onReviewAlerts}
        >
          Review Alerts
        </button>
      </div>
    </div>
  )
}

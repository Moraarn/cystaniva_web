'use client'

import { Button } from "@/components/ui/button"
import { CheckCircle, AlertTriangle } from "lucide-react"

interface AIHealthCheckProps {
  riskStatus: string
  lastCheck: string
  onRunNewCheck: () => void
}

export function AIHealthCheck({ riskStatus, lastCheck, onRunNewCheck }: AIHealthCheckProps) {
  const getRiskColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "low risk": return "text-success"
      case "moderate risk": return "text-warning"
      case "high risk": return "text-danger"
      default: return "text-muted-foreground"
    }
  }

  const getRiskIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "low risk": return <CheckCircle className="h-8 w-8" />
      case "moderate risk": return <AlertTriangle className="h-8 w-8" />
      case "high risk": return <AlertTriangle className="h-8 w-8" />
      default: return <CheckCircle className="h-8 w-8" />
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h2 className="text-xl font-semibold mb-4">AI Health Check</h2>
      <div className="text-center mb-4">
        <div className={`w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3 ${getRiskColor(riskStatus)}`}>
          {getRiskIcon(riskStatus)}
        </div>
        <div className={`text-lg font-medium ${getRiskColor(riskStatus)}`}>{riskStatus}</div>
        <div className="text-sm text-muted-foreground">Overall health status</div>
        <div className="text-xs text-muted-foreground mt-1">Last check: {lastCheck}</div>
      </div>
      <Button onClick={onRunNewCheck} className="w-full">
        Run New Check
      </Button>
    </div>
  )
}

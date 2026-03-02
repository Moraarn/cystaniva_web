'use client'

import { Calendar, Shield, Activity, Clock } from "lucide-react"

interface QuickStatsProps {
  stats: {
    cycleDay: number
    cycleLength: number
    riskStatus: string
    lastCheck: string
    symptoms: {
      count: number
      list: string
    }
    nextCheck: string
  }
}

export function QuickStats({ stats }: QuickStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Cycle Day</span>
          <Calendar className="h-5 w-5 text-primary" />
        </div>
        <div className="text-2xl font-bold text-foreground">Day {stats.cycleDay}</div>
        <div className="text-sm text-muted-foreground">{stats.cycleLength}-day cycle</div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Risk Status</span>
          <Shield className="h-5 w-5 text-success" />
        </div>
        <div className="text-2xl font-bold text-success">{stats.riskStatus}</div>
        <div className="text-sm text-muted-foreground">Last check: {stats.lastCheck}</div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Symptoms</span>
          <Activity className="h-5 w-5 text-warning" />
        </div>
        <div className="text-2xl font-bold text-foreground">{stats.symptoms.count} Active</div>
        <div className="text-sm text-muted-foreground">{stats.symptoms.list}</div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Next Check</span>
          <Clock className="h-5 w-5 text-primary" />
        </div>
        <div className="text-2xl font-bold text-foreground">{stats.nextCheck}</div>
        <div className="text-sm text-muted-foreground">AI Health Check</div>
      </div>
    </div>
  )
}

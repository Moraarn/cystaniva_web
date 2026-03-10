import { Users, AlertTriangle, FileText, Calendar } from "lucide-react"

interface ClinicianStatsProps {
  stats: {
    totalPatients: number
    patientGrowth: string
    highRisk: number
    pendingReviews: number
    appointments: number
  }
}

export function ClinicianStats({ stats }: ClinicianStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Total Patients</span>
          <Users className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-2xl font-bold text-foreground">{stats.totalPatients}</div>
        <div className="text-sm text-success">{stats.patientGrowth}</div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">High Risk</span>
          <AlertTriangle className="h-8 w-8 text-danger" />
        </div>
        <div className="text-2xl font-bold text-danger">{stats.highRisk}</div>
        <div className="text-sm text-muted-foreground">Require immediate attention</div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Pending Reviews</span>
          <FileText className="h-8 w-8 text-warning" />
        </div>
        <div className="text-2xl font-bold text-warning">{stats.pendingReviews}</div>
        <div className="text-sm text-muted-foreground">AI assessments to review</div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">Appointments</span>
          <Calendar className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-2xl font-bold text-foreground">{stats.appointments}</div>
        <div className="text-sm text-muted-foreground">Today</div>
      </div>
    </div>
  )
}

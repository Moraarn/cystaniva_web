'use client'

import { Calendar } from "lucide-react"

interface Appointment {
  id: string
  patientName: string
  time: string
  type: string
  status: "confirmed" | "pending" | "urgent"
}

interface UpcomingAppointmentsProps {
  appointments: Appointment[]
  onViewAppointment: (appointmentId: string) => void
}

export function UpcomingAppointments({ appointments, onViewAppointment }: UpcomingAppointmentsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "text-success bg-success/10"
      case "pending": return "text-warning bg-warning/10"
      case "urgent": return "text-danger bg-danger/10"
      default: return "text-muted-foreground bg-muted/50"
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Today's Appointments</h2>
        <button className="text-sm text-primary hover:underline">View Schedule</button>
      </div>
      <div className="space-y-3">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
              <div>
                <div className="font-medium">{appointment.patientName}</div>
                <div className="text-sm text-muted-foreground">{appointment.type}</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">{appointment.time}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                {appointment.status}
              </span>
              <button
                className="text-sm text-primary hover:underline"
                onClick={() => onViewAppointment(appointment.id)}
              >
                View →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

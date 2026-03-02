'use client'

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Calendar, Droplets, Thermometer, Activity } from "lucide-react"

export default function PatientMenstrual() {
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  const cycleData = {
    currentDay: 12,
    cycleLength: 28,
    lastPeriod: "2024-02-28",
    nextPeriod: "2024-03-27",
    ovulation: "2024-03-13",
    fertileWindow: "2024-03-11 to 2024-03-15"
  }

  const symptoms = [
    { day: 1, symptom: "Period started", intensity: "moderate" },
    { day: 2, symptom: "Cramps", intensity: "severe" },
    { day: 3, symptom: "Heavy flow", intensity: "moderate" },
    { day: 12, symptom: "Ovulation pain", intensity: "mild" },
    { day: 25, symptom: "PMS symptoms", intensity: "mild" }
  ]

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Menstrual Cycle</h1>
          <p className="text-muted-foreground">Track your menstrual health and predict patterns</p>
        </div>

        {/* Current Cycle Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-card p-6 rounded-lg border border-border">
            <h2 className="text-xl font-semibold mb-4">Current Cycle</h2>
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span>Day {cycleData.currentDay} of {cycleData.cycleLength}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div 
                  className="bg-primary h-3 rounded-full transition-all duration-500" 
                  style={{ width: `${(cycleData.currentDay / cycleData.cycleLength) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <Calendar className="h-5 w-5 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Last Period</div>
                <div className="font-semibold">{cycleData.lastPeriod}</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <Droplets className="h-5 w-5 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Next Period</div>
                <div className="font-semibold">{cycleData.nextPeriod}</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <Activity className="h-5 w-5 text-success mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Ovulation</div>
                <div className="font-semibold">{cycleData.ovulation}</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <Thermometer className="h-5 w-5 text-warning mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Fertile Window</div>
                <div className="font-semibold text-xs">{cycleData.fertileWindow}</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button className="w-full">
                  Log Period Start
                </Button>
                <Button variant="outline" className="w-full">
                  Log Symptoms
                </Button>
                <Button variant="outline" className="w-full">
                  View Calendar
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Cycle Calendar */}
        <div className="bg-card p-6 rounded-lg border border-border mb-8">
          <h2 className="text-xl font-semibold mb-4">March 2024</h2>
          <div className="grid grid-cols-7 gap-2 text-center">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-sm font-medium text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {Array.from({ length: 35 }, (_, i) => {
              const dayNumber = i - 3 + 1
              const isCurrentMonth = dayNumber > 0 && dayNumber <= 31
              const isToday = dayNumber === 12
              const isPeriodDay = dayNumber >= 1 && dayNumber <= 5
              const isFertile = dayNumber >= 11 && dayNumber <= 15
              const isOvulation = dayNumber === 13
              
              if (!isCurrentMonth) {
                return <div key={i} className="p-2"></div>
              }
              
              return (
                <div
                  key={i}
                  className={`
                    p-2 rounded-lg cursor-pointer transition-colors
                    ${isToday ? 'bg-primary text-primary-foreground' : ''}
                    ${isPeriodDay && !isToday ? 'bg-red-100 text-red-800' : ''}
                    ${isFertile && !isToday && !isPeriodDay ? 'bg-green-100 text-green-800' : ''}
                    ${isOvulation && !isToday ? 'bg-blue-100 text-blue-800' : ''}
                    ${!isToday && !isPeriodDay && !isFertile && !isOvulation ? 'hover:bg-muted' : ''}
                  `}
                >
                  {dayNumber}
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Symptoms */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h2 className="text-xl font-semibold mb-4">Cycle Symptoms</h2>
          <div className="space-y-3">
            {symptoms.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <div className="font-medium">{item.symptom}</div>
                  <div className="text-sm text-muted-foreground">Day {item.day}</div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  item.intensity === 'mild' ? 'bg-green-100 text-green-800' :
                  item.intensity === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {item.intensity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

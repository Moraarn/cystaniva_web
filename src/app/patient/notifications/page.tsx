'use client'

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Bell, Star, CheckCircle, Droplet, Pill, BookOpen, Settings, Activity, AlertTriangle, Calendar } from "lucide-react"

export default function PatientNotifications() {
  const [filter, setFilter] = useState("all")
  
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  const notifications = [
    {
      id: 1,
      type: "period-reminder",
      title: "Period Reminder",
      message: "Your next period is expected in 16 days",
      time: "2 hours ago",
      read: false,
      icon: <Droplet className="h-5 w-5" />,
      action: "View Calendar"
    },
    {
      id: 2,
      type: "health-tip",
      title: "Health Tip",
      message: "Stay hydrated during your cycle to reduce bloating",
      time: "5 hours ago",
      read: false,
      icon: <Droplet className="h-5 w-5" />,
      action: "Learn More"
    },
    {
      id: 3,
      type: "medication-reminder",
      title: "Medication Reminder",
      message: "Time to take your iron supplements",
      time: "1 day ago",
      read: true,
      icon: <Pill className="h-5 w-5" />,
      action: "Mark Taken"
    },
    {
      id: 4,
      type: "appointment-reminder",
      title: "Appointment Reminder",
      message: "Your gynecologist appointment is tomorrow at 2:00 PM",
      time: "1 day ago",
      read: true,
      icon: <Calendar className="h-5 w-5" />,
      action: "View Details"
    },
    {
      id: 5,
      type: "ai-insight",
      title: "AI Health Insight",
      message: "Your symptom patterns suggest mild hormonal fluctuations",
      time: "2 days ago",
      read: true,
      icon: <Activity className="h-5 w-5" />,
      action: "View Analysis"
    },
    {
      id: 6,
      type: "educational",
      title: "New Content Available",
      message: "Check out our new guide on managing PCOS symptoms",
      time: "3 days ago",
      read: true,
      icon: <BookOpen className="h-5 w-5" />,
      action: "Read Now"
    },
    {
      id: 7,
      type: "system",
      title: "Profile Update",
      message: "Your health profile has been successfully updated",
      time: "1 week ago",
      read: true,
      icon: <CheckCircle className="h-5 w-5" />,
      action: "View Profile"
    }
  ]

  const filters = ["all", "unread", "health", "reminders", "educational", "system"]

  const filteredNotifications = notifications.filter(notification => {
    if (filter === "all") return true
    if (filter === "unread") return !notification.read
    if (filter === "health") return ["health-tip", "ai-insight"].includes(notification.type)
    if (filter === "reminders") return ["period-reminder", "medication-reminder", "appointment-reminder"].includes(notification.type)
    if (filter === "educational") return notification.type === "educational"
    if (filter === "system") return notification.type === "system"
    return true
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "period-reminder": return <Droplet className="h-4 w-4" />
      case "health-tip": return <Activity className="h-4 w-4" />
      case "medication-reminder": return <Pill className="h-4 w-4" />
      case "appointment-reminder": return <Calendar className="h-4 w-4" />
      case "ai-insight": return <Activity className="h-4 w-4" />
      case "educational": return <BookOpen className="h-4 w-4" />
      case "system": return <Settings className="h-4 w-4" />
      default: return <Bell className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "period-reminder": return "text-primary"
      case "health-tip": return "text-success"
      case "medication-reminder": return "text-warning"
      case "appointment-reminder": return "text-primary"
      case "ai-insight": return "text-accent"
      case "educational": return "text-info"
      case "system": return "text-muted-foreground"
      default: return "text-muted-foreground"
    }
  }

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
          <p className="text-muted-foreground">Stay updated with your health reminders and insights</p>
        </div>

        {/* Notification Settings */}
        <div className="bg-card p-6 rounded-lg border border-border mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Notification Preferences</h2>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Manage Settings
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm">Period Reminders</span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm">Medication Alerts</span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm">Health Tips</span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm">AI Insights</span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f === "unread" && (
                <span className="ml-2 bg-primary-foreground text-primary text-xs px-2 py-0.5 rounded-full">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </Button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-card rounded-lg border p-6 transition-all ${
                !notification.read ? "border-primary bg-primary/5" : "border-border"
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  !notification.read ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}>
                  {notification.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold flex items-center space-x-2">
                        <span>{notification.title}</span>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </h3>
                      <p className="text-muted-foreground mt-1">{notification.message}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">{notification.time}</p>
                      <Button size="sm" variant="outline" className="mt-2">
                        {notification.action}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredNotifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No notifications</h3>
            <p className="text-muted-foreground">
              {filter === "unread" 
                ? "You're all caught up! No unread notifications." 
                : `No ${filter} notifications found.`
              }
            </p>
          </div>
        )}

        {/* Notification Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card p-6 rounded-lg border border-border text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Bell className="h-6 w-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">{notifications.length}</div>
            <div className="text-sm text-muted-foreground">Total Notifications</div>
          </div>
          <div className="bg-card p-6 rounded-lg border border-border text-center">
            <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="h-6 w-6 text-warning" />
            </div>
            <div className="text-2xl font-bold text-foreground">{notifications.filter(n => !n.read).length}</div>
            <div className="text-sm text-muted-foreground">Unread</div>
          </div>
          <div className="bg-card p-6 rounded-lg border border-border text-center">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="h-6 w-6 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground">{notifications.filter(n => n.read).length}</div>
            <div className="text-sm text-muted-foreground">Read</div>
          </div>
          <div className="bg-card p-6 rounded-lg border border-border text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Activity className="h-6 w-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-foreground">Daily</div>
            <div className="text-sm text-muted-foreground">Average Frequency</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

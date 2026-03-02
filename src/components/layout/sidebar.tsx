'use client'

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Heart, 
  Calendar, 
  Activity, 
  Users, 
  Settings, 
  FileText, 
  Bell,
  Home,
  Baby,
  Stethoscope,
  MapPin,
  BarChart3
} from "lucide-react"

interface SidebarProps {
  userRole: 'patient' | 'doctor' | 'clinic_admin' | 'ngo_partner' | 'super_admin'
  className?: string
}

const patientNavItems = [
  {
    title: "Dashboard",
    href: "/patient/dashboard",
    icon: Home,
  },
  {
    title: "Health Profile",
    href: "/patient/profile",
    icon: Heart,
  },
  {
    title: "Symptom Tracker",
    href: "/patient/symptoms",
    icon: Activity,
  },
  {
    title: "Menstrual Cycle",
    href: "/patient/menstrual",
    icon: Calendar,
  },
  {
    title: "Pregnancy",
    href: "/patient/pregnancy",
    icon: Baby,
  },
  {
    title: "AI Health Check",
    href: "/patient/ai-check",
    icon: Stethoscope,
  },
  {
    title: "Find Clinics",
    href: "/patient/clinics",
    icon: MapPin,
  },
  {
    title: "Educational Content",
    href: "/patient/education",
    icon: FileText,
  },
  {
    title: "Notifications",
    href: "/patient/notifications",
    icon: Bell,
  },
]

const clinicianNavItems = [
  {
    title: "Dashboard",
    href: "/clinician/dashboard",
    icon: Home,
  },
  {
    title: "Patients",
    href: "/clinician/patients",
    icon: Users,
  },
  {
    title: "High Risk Alerts",
    href: "/clinician/alerts",
    icon: Bell,
    badge: "3",
  },
  {
    title: "Analytics",
    href: "/clinician/analytics",
    icon: BarChart3,
  },
  {
    title: "Referrals",
    href: "/clinician/referrals",
    icon: FileText,
  },
  {
    title: "Settings",
    href: "/clinician/settings",
    icon: Settings,
  },
]

const adminNavItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: Home,
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Clinics",
    href: "/admin/clinics",
    icon: MapPin,
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

interface NavItem {
  title: string
  href: string
  icon: any
  badge?: string
}

export function Sidebar({ userRole, className }: SidebarProps) {
  const pathname = usePathname()
  
  const getNavItems = (): NavItem[] => {
    switch (userRole) {
      case 'patient':
        return patientNavItems
      case 'doctor':
      case 'clinic_admin':
        return clinicianNavItems
      case 'ngo_partner':
      case 'super_admin':
        return adminNavItems
      default:
        return patientNavItems
    }
  }
  
  const navItems = getNavItems()
  
  return (
    <div className={cn("pb-12 w-64", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center pl-3 mb-6">
            <img src="/images/logo.png" alt="CystaNiva" className="h-8 w-8" />
            <span className="ml-2 text-2xl font-bold text-primary">CystaNiva</span>
          </div>
          <div className="space-y-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant={pathname === item.href ? "secondary" : "ghost"}
                className="w-full justify-start"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.title}
                  {item.badge && (
                    <Badge variant="destructive" className="ml-auto">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Star, Clock, Search, Filter, Building2, AlertTriangle } from "lucide-react"

export default function PatientClinics() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("all")
  
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  const clinics = [
    {
      id: 1,
      name: "Women's Health Center Nairobi",
      specialty: "Gynecology",
      distance: "2.3 km",
      rating: 4.8,
      reviews: 127,
      phone: "+254 712 345 678",
      address: "Nairobi, Kenya",
      waitTime: "15-30 min",
      icon: <Building2 className="h-5 w-5" />
    },
    {
      id: 2,
      name: "Mombasa Reproductive Health Clinic",
      specialty: "Obstetrics",
      distance: "5.1 km",
      rating: 4.6,
      reviews: 89,
      phone: "+254 711 234 567",
      address: "Mombasa, Kenya",
      waitTime: "30-45 min",
      icon: <Building2 className="h-5 w-5" />
    },
    {
      id: 3,
      name: "Kisumu Women's Hospital",
      specialty: "General Practice",
      distance: "8.7 km",
      rating: 4.5,
      reviews: 203,
      phone: "+254 733 456 789",
      address: "Kisumu, Kenya",
      waitTime: "45-60 min",
      icon: <Building2 className="h-5 w-5" />
    },
    {
      id: 4,
      name: "Eldoret Maternity Center",
      specialty: "Maternity Care",
      distance: "12.4 km",
      rating: 4.9,
      reviews: 156,
      phone: "+254 722 345 678",
      address: "Eldoret, Kenya",
      waitTime: "20-30 min",
      icon: <Building2 className="h-5 w-5" />
    }
  ]

  const specialties = ["all", "Gynecology", "Obstetrics", "General Practice", "Maternity Care"]

  const filteredClinics = clinics.filter(clinic => {
    const matchesSearch = clinic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         clinic.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === "all" || clinic.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Clinics</h1>
          <p className="text-muted-foreground">Locate healthcare providers near you</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card p-6 rounded-lg border border-border mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search clinics by name or location..."
                  className="w-full pl-10 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <select
                className="w-full pl-10 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>
                    {specialty === "all" ? "All Specialties" : specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Found {filteredClinics.length} clinic{filteredClinics.length !== 1 ? 's' : ''} near you
          </p>
        </div>

        {/* Clinics List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredClinics.map((clinic) => (
            <div key={clinic.id} className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      {clinic.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{clinic.name}</h3>
                      <p className="text-sm text-muted-foreground">{clinic.specialty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-sm">
                      <Star className="h-4 w-4 text-warning fill-warning" />
                      <span className="font-medium">{clinic.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{clinic.reviews} reviews</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{clinic.address}</span>
                    <span className="text-primary font-medium">• {clinic.distance}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{clinic.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Wait time: {clinic.waitTime}</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button className="flex-1">
                    Book Appointment
                  </Button>
                  <Button variant="outline" className="flex-1">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className="mt-8 bg-card p-6 rounded-lg border border-border">
          <h2 className="text-xl font-semibold mb-4">Clinic Locations</h2>
          <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Interactive map view</p>
              <p className="text-sm text-muted-foreground">Showing {filteredClinics.length} clinics in your area</p>
            </div>
          </div>
        </div>

        {/* Emergency Section */}
        <div className="mt-8 bg-danger/5 border border-danger/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-danger mb-4">Emergency Care</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-2">24/7 Emergency Hotline</h3>
              <p className="text-muted-foreground mb-4">For urgent medical assistance</p>
              <Button className="bg-danger hover:bg-danger/90">
                Call Emergency: 911
              </Button>
            </div>
            <div>
              <h3 className="font-medium mb-2">Nearest Emergency Room</h3>
              <p className="text-muted-foreground mb-4">Kenyatta National Hospital</p>
              <Button variant="outline">
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

'use client'

import * as React from "react"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, User, Stethoscope, Check, ChevronRight, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export default function SignupPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedRole, setSelectedRole] = useState<"patient" | "clinician" | null>(null)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    // Clinician specific
    licenseNumber: "",
    specialization: "",
    facility: "",
    // Patient specific
    dateOfBirth: "",
    emergencyContact: ""
  })

  const totalSteps = selectedRole === "clinician" ? 4 : 3

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    console.log("Signup attempt:", { ...formData, role: selectedRole })
    
    // Redirect to appropriate dashboard
    if (selectedRole === "clinician") {
      window.location.href = "/clinician/dashboard"
    } else {
      window.location.href = "/patient/dashboard"
    }
  }

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/images/logo.png" alt="CystaNiva" className="h-8 w-8" />
            <span className="text-xl font-bold text-primary">CystaNiva</span>
          </Link>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[...Array(totalSteps)].map((_, index) => (
              <React.Fragment key={index}>
                <div className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full border-2 text-sm font-medium transition-colors",
                  currentStep > index + 1
                    ? "bg-primary border-primary text-primary-foreground"
                    : currentStep === index + 1
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-border text-muted-foreground"
                )}>
                  {currentStep > index + 1 ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < totalSteps - 1 && (
                  <div className={cn(
                    "flex-1 h-0.5 mx-2 transition-colors",
                    currentStep > index + 1 ? "bg-primary" : "bg-border"
                  )} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step 1: Role Selection */}
        {currentStep === 1 && (
          <div className="bg-card rounded-lg border p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Choose Your Role</h2>
              <p className="text-muted-foreground">
                Select how you'll be using CystaNiva
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div
                className={cn(
                  "relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200",
                  "hover:border-primary/50 hover:shadow-md",
                  selectedRole === "patient" 
                    ? "border-primary bg-primary/5" 
                    : "border-border bg-background"
                )}
                onClick={() => setSelectedRole("patient")}
              >
                {selectedRole === "patient" && (
                  <div className="absolute top-3 right-3">
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col items-center text-center">
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center mb-4",
                    selectedRole === "patient" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-primary"
                  )}>
                    <User className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Patient</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Access health tracking, AI risk assessment, and educational resources
                  </p>
                </div>
              </div>
              
              <div
                className={cn(
                  "relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200",
                  "hover:border-primary/50 hover:shadow-md",
                  selectedRole === "clinician" 
                    ? "border-primary bg-primary/5" 
                    : "border-border bg-background"
                )}
                onClick={() => setSelectedRole("clinician")}
              >
                {selectedRole === "clinician" && (
                  <div className="absolute top-3 right-3">
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col items-center text-center">
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center mb-4",
                    selectedRole === "clinician" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-primary"
                  )}>
                    <Stethoscope className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Clinician</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Manage patients, access diagnostic tools, and provide care
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Basic Information */}
        {currentStep === 2 && (
          <div className="bg-card rounded-lg border p-8">
            <h2 className="text-2xl font-bold text-center mb-8">Basic Information</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">First Name</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={(e) => updateFormData("firstName", e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Last Name</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={(e) => updateFormData("lastName", e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input
                  type="tel"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => updateFormData("password", e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Role-Specific Information */}
        {currentStep === 3 && (
          <div className="bg-card rounded-lg border p-8">
            <h2 className="text-2xl font-bold text-center mb-8">
              {selectedRole === "patient" ? "Health Information" : "Professional Information"}
            </h2>
            
            {selectedRole === "patient" ? (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Date of Birth</label>
                  <input
                    type="date"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    value={formData.dateOfBirth}
                    onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Emergency Contact</label>
                  <input
                    type="tel"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Emergency contact number"
                    value={formData.emergencyContact}
                    onChange={(e) => updateFormData("emergencyContact", e.target.value)}
                    required
                  />
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">License Number</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Enter your medical license number"
                    value={formData.licenseNumber}
                    onChange={(e) => updateFormData("licenseNumber", e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Specialization</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g., Gynecology, Obstetrics"
                    value={formData.specialization}
                    onChange={(e) => updateFormData("specialization", e.target.value)}
                    required
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Healthcare Facility</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Name of your hospital or clinic"
                    value={formData.facility}
                    onChange={(e) => updateFormData("facility", e.target.value)}
                    required
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Additional Clinician Information */}
        {currentStep === 4 && selectedRole === "clinician" && (
          <div className="bg-card rounded-lg border p-8">
            <h2 className="text-2xl font-bold text-center mb-8">Verification</h2>
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">
                Your account will be verified within 24-48 hours. You'll receive an email once your account is approved.
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-2">What happens next?</h4>
                <ul className="text-sm text-left space-y-1">
                  <li>• We'll verify your medical license</li>
                  <li>• Confirm your facility affiliation</li>
                  <li>• Send approval via email</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          {currentStep === totalSteps ? (
            <Button onClick={handleSubmit}>
              Complete Signup
              <Check className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              disabled={currentStep === 1 && !selectedRole}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}

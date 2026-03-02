'use client'

import * as React from "react"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, Eye, EyeOff, User, Stethoscope } from "lucide-react"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<"patient" | "clinician" | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Login attempt:", { ...formData, role: selectedRole })
    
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
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/images/logo.png" alt="CystaNiva" className="h-8 w-8" />
            <span className="text-xl font-bold text-primary">CystaNiva</span>
          </Link>
        </div>

        {/* Login Form */}
        <div className="bg-card rounded-lg border p-8">
          <h2 className="text-2xl font-bold text-center mb-2">Welcome Back</h2>
          <p className="text-muted-foreground text-center mb-8">
            Sign in to your CystaNiva account
          </p>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">I am a...</label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={selectedRole === "patient" ? "default" : "outline"}
                onClick={() => setSelectedRole("patient")}
                className="h-auto p-4 flex flex-col items-center space-y-2"
              >
                <User className="h-6 w-6" />
                <span className="text-sm font-medium">Patient</span>
              </Button>
              
              <Button
                variant={selectedRole === "clinician" ? "default" : "outline"}
                onClick={() => setSelectedRole("clinician")}
                className="h-auto p-4 flex flex-col items-center space-y-2"
              >
                <Stethoscope className="h-6 w-6" />
                <span className="text-sm font-medium">Clinician</span>
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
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

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full p-3 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => updateFormData("password", e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              disabled={!selectedRole || !formData.email || !formData.password}
            >
              Sign In
            </Button>
          </form>

          {/* Quick Access for Demo */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center mb-3">
              Quick Access (Demo)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedRole("patient")
                  setFormData({ email: "patient@cystaniva.com", password: "demo123" })
                }}
              >
                Patient Demo
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedRole("clinician")
                  setFormData({ email: "clinician@cystaniva.com", password: "demo123" })
                }}
              >
                Clinician Demo
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/signup" className="text-primary hover:underline">
            Sign up
          </Link>
        </div>

        {/* Security Notice */}
        <div className="mt-8 p-4 bg-muted rounded-lg">
          <div className="flex items-start space-x-3">
            <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-semibold mb-1">Secure & Private</h4>
              <p className="text-xs text-muted-foreground">
                Your health data is encrypted and protected. We follow HIPAA compliance standards 
                to ensure your information remains confidential.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

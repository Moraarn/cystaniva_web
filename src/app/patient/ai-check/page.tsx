'use client'

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { CheckCircle, AlertTriangle, Brain, Activity } from "lucide-react"

export default function PatientAICheck() {
  const [isRunning, setIsRunning] = useState(false)
  const [showResults, setShowResults] = useState(false)
  
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  const runHealthCheck = () => {
    setIsRunning(true)
    // Simulate AI processing
    setTimeout(() => {
      setIsRunning(false)
      setShowResults(true)
    }, 3000)
  }

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">AI Health Check</h1>
          <p className="text-muted-foreground">Get personalized health insights powered by artificial intelligence</p>
        </div>

        {/* AI Check Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Main Check Area */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Brain className="h-10 w-10 text-primary" />
                </div>
                
                {!showResults ? (
                  <>
                    <h2 className="text-2xl font-semibold mb-4">AI-Powered Health Analysis</h2>
                    <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                      Our AI analyzes your symptoms, cycle patterns, and health data to provide personalized insights and early risk detection for reproductive health conditions.
                    </p>
                    
                    {!isRunning ? (
                      <Button onClick={runHealthCheck} size="lg" className="px-8">
                        <Activity className="h-4 w-4 mr-2" />
                        Run Health Check
                      </Button>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75"></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-150"></div>
                        </div>
                        <p className="text-muted-foreground">Analyzing your health data...</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-left space-y-6">
                    <h2 className="text-2xl font-semibold mb-4">Your Health Results</h2>
                    
                    {/* Risk Assessment */}
                    <div className="p-6 bg-success/5 border border-success/20 rounded-lg">
                      <div className="flex items-center space-x-3 mb-4">
                        <CheckCircle className="h-6 w-6 text-success" />
                        <h3 className="text-lg font-semibold text-success">Low Risk Assessment</h3>
                      </div>
                      <p className="text-muted-foreground mb-4">
                        Based on your current symptoms and health patterns, our AI analysis indicates low risk for concerning conditions.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-background rounded-lg">
                          <div className="text-sm text-muted-foreground">Ovarian Cyst Risk</div>
                          <div className="font-medium text-success">Very Low</div>
                        </div>
                        <div className="p-3 bg-background rounded-lg">
                          <div className="text-sm text-muted-foreground">Hormonal Balance</div>
                          <div className="font-medium text-success">Normal</div>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="p-6 bg-muted/50 rounded-lg">
                      <h3 className="font-semibold mb-4">Personalized Recommendations</h3>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium">Continue current cycle tracking</div>
                            <div className="text-sm text-muted-foreground">Your consistent logging provides valuable data</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <AlertTriangle className="h-5 w-5 text-warning mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium">Monitor bloating symptoms</div>
                            <div className="text-sm text-muted-foreground">Track if patterns change over next cycle</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium">Maintain healthy lifestyle</div>
                            <div className="text-sm text-muted-foreground">Current habits support good reproductive health</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button onClick={() => setShowResults(false)} variant="outline">
                      Run New Check
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Previous Checks */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Previous Health Checks</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <div className="font-medium">March 8, 2024</div>
                    <div className="text-sm text-muted-foreground">Low Risk • Normal patterns detected</div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <div className="font-medium">March 1, 2024</div>
                    <div className="text-sm text-muted-foreground">Low Risk • Mild symptoms noted</div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <div className="font-medium">February 22, 2024</div>
                    <div className="text-sm text-muted-foreground">Low Risk • All systems normal</div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">How It Works</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-primary">1</span>
                  </div>
                  <div>
                    <div className="font-medium">Data Collection</div>
                    <div className="text-sm text-muted-foreground">Analyzes your symptoms, cycle data, and health history</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-primary">2</span>
                  </div>
                  <div>
                    <div className="font-medium">AI Analysis</div>
                    <div className="text-sm text-muted-foreground">Machine learning algorithms identify patterns and risks</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-primary">3</span>
                  </div>
                  <div>
                    <div className="font-medium">Personalized Insights</div>
                    <div className="text-sm text-muted-foreground">Get tailored recommendations for your health</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">What We Check</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Ovarian cyst risk factors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Hormonal balance patterns</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Menstrual cycle regularity</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Symptom correlations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Overall health trends</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

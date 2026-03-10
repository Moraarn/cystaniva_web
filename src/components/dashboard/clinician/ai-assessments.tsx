'use client'

import { Brain, TrendingUp, TrendingDown } from "lucide-react"

interface Assessment {
  id: string
  patientName: string
  assessmentType: string
  riskLevel: "Low" | "Medium" | "High"
  confidence: number
  completedAt: string
}

interface AIAssessmentsProps {
  assessments: Assessment[]
  onReviewAssessment: (assessmentId: string) => void
}

export function AIAssessments({ assessments, onReviewAssessment }: AIAssessmentsProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "High": return "text-danger bg-danger/10"
      case "Medium": return "text-warning bg-warning/10"
      case "Low": return "text-success bg-success/10"
      default: return "text-muted-foreground bg-muted/50"
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-success"
    if (confidence >= 70) return "text-warning"
    return "text-danger"
  }

  const getConfidenceIcon = (confidence: number) => {
    if (confidence >= 90) return <TrendingUp className="h-3 w-3" />
    if (confidence >= 70) return <TrendingDown className="h-3 w-3" />
    return <Brain className="h-3 w-3" />
  }

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">AI Assessments</h2>
        <button className="text-sm text-primary hover:underline">View All</button>
      </div>
      <div className="space-y-4">
        {assessments.map((assessment) => (
          <div key={assessment.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Brain className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium">{assessment.patientName}</div>
                <div className="text-sm text-muted-foreground">{assessment.assessmentType}</div>
                <div className="text-xs text-muted-foreground mt-1">{assessment.completedAt}</div>
              </div>
            </div>
            <div className="text-right">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(assessment.riskLevel)}`}>
                {assessment.riskLevel} Risk
              </span>
              <div className="text-xs text-muted-foreground mt-1 flex items-center space-x-1">
                <span>Confidence:</span>
                <span className={getConfidenceColor(assessment.confidence)}>{assessment.confidence}%</span>
                {getConfidenceIcon(assessment.confidence)}
              </div>
              <button
                className="text-sm text-primary hover:underline mt-1 block"
                onClick={() => onReviewAssessment(assessment.id)}
              >
                Review →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

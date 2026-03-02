export type UserRole = 'patient' | 'doctor' | 'clinic_admin' | 'ngo_partner' | 'super_admin'

export type Gender = 'male' | 'female' | 'other'

export type RiskLevel = 'low' | 'medium' | 'high'

export interface Profile {
  id: string
  user_id: string
  first_name: string
  last_name: string
  phone: string
  date_of_birth: Date
  gender: Gender
  location: {
    country: string
    region: string
    city: string
  }
  role: UserRole
  created_at: Date
  updated_at: Date
}

export interface HealthProfile {
  id: string
  user_id: string
  height_cm: number
  weight_kg: number
  blood_type: string
  allergies: string[]
  chronic_conditions: string[]
  medications: string[]
  last_menstrual_period?: Date
  menstrual_cycle_length: number
  pregnancy_status: 'not_pregnant' | 'pregnant' | 'postpartum' | 'trying_to_conceive'
  number_of_pregnancies: number
  number_of_children: number
  created_at: Date
  updated_at: Date
}

export interface SymptomLog {
  id: string
  user_id: string
  date: Date
  symptoms: Symptom[]
  severity: 1 | 2 | 3 | 4 | 5
  notes?: string
  created_at: Date
}

export interface Symptom {
  type: 'pelvic_pain' | 'bloating' | 'irregular_periods' | 'heavy_bleeding' | 'nausea' | 'fatigue' | 'breast_tenderness' | 'other'
  description: string
  duration_days: number
}

export interface PregnancyTracking {
  id: string
  user_id: string
  pregnancy_start_date: Date
  current_week: number
  due_date: Date
  prenatal_care: boolean
  complications: string[]
  weight_gain_kg: number
  blood_pressure_systolic: number
  blood_pressure_diastolic: number
  created_at: Date
  updated_at: Date
}

export interface AIRiskResult {
  id: string
  user_id: string
  assessment_type: 'ovarian_cyst' | 'menstrual_disorder' | 'fertility' | 'pregnancy_complication'
  risk_score: number
  risk_level: RiskLevel
  recommendations: string[]
  urgency_level: 'routine' | 'soon' | 'urgent'
  ai_confidence: number
  data_points: SymptomLog[]
  created_at: Date
}

export interface Referral {
  id: string
  patient_id: string
  clinic_id: string
  doctor_id?: string
  reason: string
  urgency_level: 'routine' | 'soon' | 'urgent'
  status: 'pending' | 'accepted' | 'completed' | 'cancelled'
  referral_notes: string
  created_at: Date
  updated_at: Date
}

export interface Clinic {
  id: string
  name: string
  type: 'hospital' | 'clinic' | 'health_center'
  location: {
    country: string
    region: string
    city: string
    address: string
    coordinates: {
      lat: number
      lng: number
    }
  }
  services: string[]
  contact: {
    phone: string
    email: string
  }
  operating_hours: {
    [key: string]: string
  }
  verified: boolean
  created_at: Date
  updated_at: Date
}

export interface Notification {
  id: string
  user_id: string
  type: 'reminder' | 'alert' | 'educational' | 'referral_update'
  title: string
  message: string
  scheduled_for?: Date
  read: boolean
  created_at: Date
}

export interface EducationalContent {
  id: string
  title: string
  content: string
  type: 'text' | 'audio' | 'video'
  category: 'menstrual_health' | 'pregnancy' | 'fertility' | 'general'
  language: string
  reading_level: 'basic' | 'intermediate' | 'advanced'
  duration_minutes?: number
  created_at: Date
  updated_at: Date
}

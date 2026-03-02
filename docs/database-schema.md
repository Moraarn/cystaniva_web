# CystaNiva Database Schema

## Overview
This document outlines the complete database schema for the CystaNiva reproductive health AI platform using Supabase (PostgreSQL).

## Tables

### 1. profiles
User profile information and authentication data.

```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female', 'other')),
  country TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('patient', 'doctor', 'clinic_admin', 'ngo_partner', 'super_admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_location ON profiles(country, region, city);
```

### 2. health_profiles
Detailed health information for patients.

```sql
CREATE TABLE health_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  height_cm DECIMAL(5,2),
  weight_kg DECIMAL(5,2),
  blood_type TEXT CHECK (blood_type IN ('A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-')),
  allergies TEXT[],
  chronic_conditions TEXT[],
  medications TEXT[],
  last_menstrual_period DATE,
  menstrual_cycle_length INTEGER CHECK (menstrual_cycle_length BETWEEN 20 AND 45),
  pregnancy_status TEXT CHECK (pregnancy_status IN ('not_pregnant', 'pregnant', 'postpartum', 'trying_to_conceive')),
  number_of_pregnancies INTEGER DEFAULT 0,
  number_of_children INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE UNIQUE INDEX idx_health_profiles_user_id ON health_profiles(user_id);
```

### 3. symptom_logs
Patient-reported symptoms and health events.

```sql
CREATE TABLE symptom_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  symptoms JSONB NOT NULL, -- Array of symptom objects
  severity INTEGER CHECK (severity BETWEEN 1 AND 5),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_symptom_logs_user_date ON symptom_logs(user_id, date DESC);
CREATE INDEX idx_symptom_logs_severity ON symptom_logs(severity);
CREATE INDEX idx_symptom_logs_symptoms ON symptom_logs USING GIN(symptoms);
```

### 4. pregnancy_tracking
Pregnancy monitoring data.

```sql
CREATE TABLE pregnancy_tracking (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  pregnancy_start_date DATE NOT NULL,
  current_week INTEGER NOT NULL,
  due_date DATE NOT NULL,
  prenatal_care BOOLEAN DEFAULT false,
  complications TEXT[],
  weight_gain_kg DECIMAL(5,2) DEFAULT 0,
  blood_pressure_systolic INTEGER,
  blood_pressure_diastolic INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_pregnancy_tracking_user_id ON pregnancy_tracking(user_id);
CREATE INDEX idx_pregnancy_tracking_week ON pregnancy_tracking(current_week);
```

### 5. ai_risk_results
AI-powered risk assessment results.

```sql
CREATE TABLE ai_risk_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  assessment_type TEXT NOT NULL CHECK (assessment_type IN ('ovarian_cyst', 'menstrual_disorder', 'fertility', 'pregnancy_complication')),
  risk_score DECIMAL(3,2) CHECK (risk_score BETWEEN 0 AND 10),
  risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
  recommendations TEXT[],
  urgency_level TEXT NOT NULL CHECK (urgency_level IN ('routine', 'soon', 'urgent')),
  ai_confidence DECIMAL(3,2) CHECK (ai_confidence BETWEEN 0 AND 1),
  data_points JSONB, -- Reference to symptom_logs used
  reviewed_by UUID REFERENCES profiles(id), -- Clinician who reviewed
  review_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_ai_risk_results_user_id ON ai_risk_results(user_id);
CREATE INDEX idx_ai_risk_results_risk_level ON ai_risk_results(risk_level);
CREATE INDEX idx_ai_risk_results_urgency ON ai_risk_results(urgency_level);
CREATE INDEX idx_ai_risk_results_created_at ON ai_risk_results(created_at DESC);
```

### 6. clinics
Healthcare facility information.

```sql
CREATE TABLE clinics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('hospital', 'clinic', 'health_center')),
  country TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  coordinates POINT, -- PostGIS point for location
  services TEXT[],
  phone TEXT NOT NULL,
  email TEXT,
  operating_hours JSONB, -- Day -> hours mapping
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_clinics_location ON clinics(country, region, city);
CREATE INDEX idx_clinics_coordinates ON clinics USING GIN(coordinates);
CREATE INDEX idx_clinics_services ON clinics USING GIN(services);
```

### 7. referrals
Patient referral tracking.

```sql
CREATE TABLE referrals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  clinic_id UUID REFERENCES clinics(id) ON DELETE CASCADE NOT NULL,
  doctor_id UUID REFERENCES profiles(id), -- Referring doctor
  reason TEXT NOT NULL,
  urgency_level TEXT NOT NULL CHECK (urgency_level IN ('routine', 'soon', 'urgent')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'accepted', 'completed', 'cancelled')),
  referral_notes TEXT,
  accepted_by UUID REFERENCES profiles(id), -- Accepting doctor
  accepted_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_referrals_patient_id ON referrals(patient_id);
CREATE INDEX idx_referrals_clinic_id ON referrals(clinic_id);
CREATE INDEX idx_referrals_status ON referrals(status);
CREATE INDEX idx_referrals_urgency ON referrals(urgency_level);
```

### 8. notifications
System notifications for users.

```sql
CREATE TABLE notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('reminder', 'alert', 'educational', 'referral_update')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  scheduled_for TIMESTAMP WITH TIME ZONE,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_scheduled ON notifications(scheduled_for);
```

### 9. educational_content
Educational materials for patients.

```sql
CREATE TABLE educational_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('text', 'audio', 'video')),
  category TEXT NOT NULL CHECK (category IN ('menstrual_health', 'pregnancy', 'fertility', 'general')),
  language TEXT DEFAULT 'en',
  reading_level TEXT CHECK (reading_level IN ('basic', 'intermediate', 'advanced')),
  duration_minutes INTEGER,
  audio_url TEXT,
  video_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_educational_content_category ON educational_content(category);
CREATE INDEX idx_educational_content_language ON educational_content(language);
CREATE INDEX idx_educational_content_type ON educational_content(type);
```

## Row Level Security (RLS) Policies

### profiles table
```sql
-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Users can view their own profile
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Clinicians can view patient profiles they have access to
CREATE POLICY "Clinicians can view assigned patients" ON profiles
  FOR SELECT USING (
    auth.uid() IN (
      SELECT doctor_id FROM referrals WHERE patient_id = profiles.id
      UNION
      SELECT doctor_id FROM ai_risk_results WHERE user_id = profiles.id AND reviewed_by = auth.uid()
    )
  );
```

### health_profiles table
```sql
ALTER TABLE health_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own health profile" ON health_profiles
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Clinicians can view patient health profiles" ON health_profiles
  FOR SELECT USING (
    auth.uid() IN (
      SELECT doctor_id FROM referrals WHERE patient_id = health_profiles.user_id
    )
  );
```

## Functions and Triggers

### Update updated_at timestamp
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to relevant tables
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_health_profiles_updated_at BEFORE UPDATE ON health_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pregnancy_tracking_updated_at BEFORE UPDATE ON pregnancy_tracking
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_referrals_updated_at BEFORE UPDATE ON referrals
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### Calculate pregnancy week
```sql
CREATE OR REPLACE FUNCTION update_pregnancy_week()
RETURNS TRIGGER AS $$
BEGIN
  NEW.current_week = EXTRACT(WEEK FROM (CURRENT_DATE - NEW.pregnancy_start_date)) + 1;
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_pregnancy_week_trigger BEFORE INSERT OR UPDATE ON pregnancy_tracking
  FOR EACH ROW EXECUTE FUNCTION update_pregnancy_week();
```

## Data Views

### Patient Summary View
```sql
CREATE VIEW patient_summary AS
SELECT 
  p.id,
  p.first_name,
  p.last_name,
  p.phone,
  p.date_of_birth,
  p.gender,
  p.location,
  hp.height_cm,
  hp.weight_kg,
  hp.pregnancy_status,
  pt.current_week as pregnancy_week,
  pt.due_date,
  (SELECT risk_level FROM ai_risk_results WHERE user_id = p.id ORDER BY created_at DESC LIMIT 1) as latest_risk_level,
  (SELECT created_at FROM symptom_logs WHERE user_id = p.id ORDER BY date DESC LIMIT 1) as last_symptom_log
FROM profiles p
LEFT JOIN health_profiles hp ON p.id = hp.user_id
LEFT JOIN pregnancy_tracking pt ON p.id = pt.user_id
WHERE p.role = 'patient';
```

### Risk Analytics View
```sql
CREATE VIEW risk_analytics AS
SELECT 
  ar.assessment_type,
  ar.risk_level,
  COUNT(*) as count,
  AVG(ar.risk_score) as avg_score,
  DATE_TRUNC('month', ar.created_at) as month
FROM ai_risk_results ar
GROUP BY ar.assessment_type, ar.risk_level, DATE_TRUNC('month', ar.created_at)
ORDER BY month DESC, ar.risk_level;
```

## Migration Strategy

1. **Initial Setup**: Create all tables with basic structure
2. **Data Import**: Import existing patient data if available
3. **RLS Implementation**: Add security policies progressively
4. **Index Optimization**: Monitor query performance and add indexes as needed
5. **Backup Strategy**: Set up automated backups with point-in-time recovery

## Performance Considerations

- Use JSONB for flexible symptom data with GIN indexes
- Implement proper indexing for frequently queried columns
- Consider partitioning large tables by date or region
- Use materialized views for complex analytics queries
- Implement connection pooling for high-traffic periods

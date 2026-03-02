# CystaNiva AI Integration Architecture

## Overview
This document outlines the AI/ML integration architecture for the CystaNiva reproductive health platform, including risk scoring algorithms, data processing pipelines, and model deployment strategies.

## AI Components

### 1. Risk Assessment Engine

#### Assessment Types
- **Ovarian Cyst Detection**: Early identification of cyst risk factors
- **Menstrual Disorder Analysis**: Pattern recognition for irregular cycles
- **Fertility Assessment**: Reproductive health and conception likelihood
- **Pregnancy Complication Prediction**: Maternal and fetal risk factors

#### Risk Scoring Algorithm (Rule-Based Initial Implementation)

```python
class RiskAssessmentEngine:
    def __init__(self):
        self.risk_weights = {
            'ovarian_cyst': {
                'pelvic_pain': 0.3,
                'bloating': 0.2,
                'irregular_periods': 0.25,
                'heavy_bleeding': 0.15,
                'family_history': 0.1
            },
            'menstrual_disorder': {
                'cycle_irregularity': 0.4,
                'pain_severity': 0.3,
                'bleeding_pattern': 0.2,
                'duration_variations': 0.1
            },
            'fertility': {
                'age_factor': 0.3,
                'cycle_regularity': 0.25,
                'bmi': 0.2,
                'lifestyle_factors': 0.15,
                'medical_history': 0.1
            },
            'pregnancy_complication': {
                'maternal_age': 0.25,
                'previous_complications': 0.3,
                'current_symptoms': 0.2,
                'blood_pressure': 0.15,
                'weight_gain': 0.1
            }
        }
    
    def calculate_risk_score(self, assessment_type: str, symptom_data: dict) -> float:
        """Calculate risk score (0-10) for given assessment type"""
        weights = self.risk_weights.get(assessment_type, {})
        score = 0.0
        
        for factor, weight in weights.items():
            factor_value = symptom_data.get(factor, 0)
            # Normalize factor values to 0-10 scale
            normalized_value = self._normalize_factor(factor, factor_value)
            score += normalized_value * weight
        
        return min(10.0, max(0.0, score))
    
    def _normalize_factor(self, factor: str, value: any) -> float:
        """Normalize different factor types to 0-10 scale"""
        if factor in ['pelvic_pain', 'pain_severity', 'current_symptoms']:
            # Pain scales (1-5) normalized to 0-10
            return (value / 5.0) * 10 if isinstance(value, (int, float)) else 0
        elif factor in ['age_factor', 'maternal_age']:
            # Age risk increases after 35
            if value >= 35:
                return min(10.0, ((value - 35) / 15.0) * 10)
            return 0
        elif factor in ['bmi']:
            # BMI risk for underweight (<18.5) or overweight (>25)
            if value < 18.5:
                return ((18.5 - value) / 10.0) * 10
            elif value > 25:
                return min(10.0, ((value - 25) / 15.0) * 10)
            return 0
        else:
            # Binary or categorical factors
            return 10.0 if value else 0.0
    
    def determine_risk_level(self, score: float) -> str:
        """Convert risk score to risk level"""
        if score < 3.0:
            return 'low'
        elif score < 7.0:
            return 'medium'
        else:
            return 'high'
    
    def generate_recommendations(self, assessment_type: str, risk_level: str) -> list:
        """Generate personalized recommendations based on risk level"""
        recommendations = {
            'low': [
                'Continue regular monitoring',
                'Maintain healthy lifestyle',
                'Schedule routine check-up in 3 months'
            ],
            'medium': [
                'Increase monitoring frequency',
                'Consider specialist consultation',
                'Implement lifestyle modifications',
                'Schedule follow-up in 2-4 weeks'
            ],
            'high': [
                'Seek immediate medical attention',
                'Urgent specialist referral required',
                'Comprehensive diagnostic testing',
                'Daily monitoring recommended'
            ]
        }
        
        type_specific = {
            'ovarian_cyst': {
                'medium': ['Pelvic ultrasound recommended', 'Hormonal evaluation'],
                'high': ['Immediate pelvic imaging', 'CA-125 blood test', 'Gynecologist consultation']
            },
            'menstrual_disorder': {
                'medium': ['Hormone level testing', 'Lifestyle stress management'],
                'high': ['Comprehensive hormonal panel', 'Pelvic examination', 'Endocrinologist referral']
            },
            'fertility': {
                'medium': ['Ovulation tracking', 'Preconception counseling'],
                'high': ['Fertility specialist consultation', 'Advanced reproductive testing']
            },
            'pregnancy_complication': {
                'medium': ['Increased prenatal visits', 'Additional monitoring'],
                'high': ['Immediate obstetric evaluation', 'Hospital monitoring may be required']
            }
        }
        
        base_recs = recommendations.get(risk_level, [])
        specific_recs = type_specific.get(assessment_type, {}).get(risk_level, [])
        
        return base_recs + specific_recs
```

### 2. Machine Learning Pipeline

#### Data Collection Features
```python
# Feature extraction for ML models
class FeatureExtractor:
    def extract_symptom_features(self, symptom_logs: list) -> dict:
        """Extract time-series features from symptom logs"""
        features = {
            'symptom_frequency': {},
            'pain_patterns': {},
            'cycle_regularity': {},
            'severity_trends': {}
        }
        
        # Calculate symptom frequencies
        for log in symptom_logs:
            for symptom in log.get('symptoms', []):
                symptom_type = symptom.get('type')
                features['symptom_frequency'][symptom_type] = \
                    features['symptom_frequency'].get(symptom_type, 0) + 1
        
        # Analyze pain patterns
        pain_logs = [log for log in symptom_logs if 'pain' in str(log.get('symptoms', [])).lower()]
        if pain_logs:
            severities = [log.get('severity', 0) for log in pain_logs]
            features['pain_patterns'] = {
                'avg_severity': sum(severities) / len(severities),
                'max_severity': max(severities),
                'severity_variance': self._calculate_variance(severities)
            }
        
        return features
    
    def extract_temporal_features(self, health_profile: dict) -> dict:
        """Extract temporal features from health data"""
        return {
            'age': self._calculate_age(health_profile.get('date_of_birth')),
            'cycle_length': health_profile.get('menstrual_cycle_length', 28),
            'pregnancy_count': health_profile.get('number_of_pregnancies', 0),
            'bmi': self._calculate_bmi(
                health_profile.get('height_cm', 0),
                health_profile.get('weight_kg', 0)
            )
        }
```

#### Model Training Pipeline
```python
class ModelTrainer:
    def __init__(self):
        self.models = {
            'ovarian_cyst': RandomForestClassifier(),
            'menstrual_disorder': GradientBoostingClassifier(),
            'fertility': LogisticRegression(),
            'pregnancy_complication': XGBClassifier()
        }
    
    def train_models(self, training_data: pd.DataFrame):
        """Train models for each assessment type"""
        results = {}
        
        for assessment_type, model in self.models.items():
            # Prepare features and labels
            X, y = self._prepare_training_data(training_data, assessment_type)
            
            # Split data
            X_train, X_test, y_train, y_test = train_test_split(
                X, y, test_size=0.2, random_state=42, stratify=y
            )
            
            # Train model
            model.fit(X_train, y_train)
            
            # Evaluate
            predictions = model.predict(X_test)
            probabilities = model.predict_proba(X_test)
            
            results[assessment_type] = {
                'accuracy': accuracy_score(y_test, predictions),
                'precision': precision_score(y_test, predictions, average='weighted'),
                'recall': recall_score(y_test, predictions, average='weighted'),
                'f1': f1_score(y_test, predictions, average='weighted'),
                'auc_roc': roc_auc_score(y_test, probabilities, multi_class='ovr')
            }
        
        return results
```

### 3. API Integration

#### FastAPI Service Structure
```python
# ai_service/main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI(title="CystaNiva AI Service", version="1.0.0")

class SymptomData(BaseModel):
    symptoms: List[Dict[str, Any]]
    severity: int
    duration_days: int
    notes: str

class HealthProfile(BaseModel):
    age: int
    height_cm: float
    weight_kg: float
    menstrual_cycle_length: int
    pregnancy_status: str
    last_menstrual_period: str

class RiskAssessmentRequest(BaseModel):
    user_id: str
    assessment_type: str
    symptom_data: SymptomData
    health_profile: HealthProfile
    historical_data: List[Dict[str, Any]]

class RiskAssessmentResponse(BaseModel):
    risk_score: float
    risk_level: str
    recommendations: List[str]
    urgency_level: str
    confidence: float
    explanation: str

@app.post("/assess-risk", response_model=RiskAssessmentResponse)
async def assess_risk(request: RiskAssessmentRequest):
    """Perform AI risk assessment"""
    try:
        engine = RiskAssessmentEngine()
        
        # Calculate risk score
        risk_score = engine.calculate_risk_score(
            request.assessment_type,
            request.symptom_data.dict()
        )
        
        # Determine risk level
        risk_level = engine.determine_risk_level(risk_score)
        
        # Generate recommendations
        recommendations = engine.generate_recommendations(
            request.assessment_type,
            risk_level
        )
        
        # Determine urgency
        urgency_map = {'low': 'routine', 'medium': 'soon', 'high': 'urgent'}
        urgency_level = urgency_map.get(risk_level, 'routine')
        
        # Calculate confidence (placeholder for ML model confidence)
        confidence = min(0.95, 0.7 + (risk_score / 20))
        
        return RiskAssessmentResponse(
            risk_score=risk_score,
            risk_level=risk_level,
            recommendations=recommendations,
            urgency_level=urgency_level,
            confidence=confidence,
            explanation=f"Risk assessment based on {request.assessment_type} analysis"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "1.0.0"}
```

### 4. Model Deployment Architecture

#### Docker Configuration
```dockerfile
# ai_service/Dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Kubernetes Deployment
```yaml
# k8s/ai-service-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cystaniva-ai-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: cystaniva-ai-service
  template:
    metadata:
      labels:
        app: cystaniva-ai-service
    spec:
      containers:
      - name: ai-service
        image: cystaniva/ai-service:latest
        ports:
        - containerPort: 8000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: cystaniva-secrets
              key: database-url
        resources:
          requests:
            memory: "512Mi"
            cpu: "250m"
          limits:
            memory: "1Gi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: cystaniva-ai-service
spec:
  selector:
    app: cystaniva-ai-service
  ports:
  - protocol: TCP
    port: 80
    targetPort: 8000
  type: ClusterIP
```

### 5. Integration with Next.js

#### AI Service Client
```typescript
// src/lib/ai-service.ts
export class AIService {
  private baseUrl: string
  
  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:8000'
  }
  
  async assessRisk(request: RiskAssessmentRequest): Promise<RiskAssessmentResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/assess-risk`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })
      
      if (!response.ok) {
        throw new Error(`AI service error: ${response.statusText}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('AI service error:', error)
      throw error
    }
  }
  
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/health`)
      return response.ok
    } catch {
      return false
    }
  }
}
```

### 6. Monitoring and Logging

#### Model Performance Monitoring
```python
# monitoring/model_monitor.py
class ModelMonitor:
    def __init__(self):
        self.metrics_collector = MetricsCollector()
    
    def log_prediction(self, assessment_type: str, prediction: dict, actual: dict = None):
        """Log model predictions for monitoring"""
        self.metrics_collector.log_metric(
            'ai_prediction',
            {
                'assessment_type': assessment_type,
                'predicted_risk': prediction.get('risk_level'),
                'predicted_score': prediction.get('risk_score'),
                'confidence': prediction.get('confidence'),
                'timestamp': datetime.utcnow(),
                'actual_outcome': actual
            }
        )
    
    def calculate_model_drift(self, assessment_type: str, time_window: int = 7):
        """Calculate model drift over time window"""
        # Implement drift detection logic
        pass
```

### 7. Data Privacy and Ethics

#### Privacy Considerations
- All patient data encrypted in transit and at rest
- No PII stored in model training datasets
- Regular audits for bias and fairness
- Patient consent for AI processing
- Right to opt-out of AI features

#### Ethical Guidelines
- AI recommendations are advisory, not diagnostic
- Always include human clinician review
- Transparent risk communication
- Cultural sensitivity for African contexts
- Accessibility considerations

### 8. Future Enhancements

#### Advanced ML Features
- Natural language processing for symptom descriptions
- Image analysis for ultrasound scans
- Predictive modeling for disease progression
- Personalized treatment recommendations
- Integration with wearable devices

#### Scalability Improvements
- Distributed model serving
- Edge computing for offline capabilities
- Real-time risk monitoring
- Automated model retraining
- A/B testing for model improvements

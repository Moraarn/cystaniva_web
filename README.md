# CystaNiva - Reproductive Health AI Platform

A comprehensive web-based reproductive health AI platform focused on early risk detection, monitoring, and care navigation for ovarian cysts, menstrual disorders, fertility concerns, and pregnancy support in low-resource African settings.

## 🌟 Features

### Core Capabilities
- **AI-Powered Risk Assessment**: Early detection of ovarian cysts, menstrual disorders, and pregnancy complications
- **Multi-Role Platform**: Tailored experiences for patients, clinicians, clinics, NGOs, and administrators
- **Mobile-First Design**: Optimized for low-bandwidth environments and mobile browsers
- **Comprehensive Health Tracking**: Menstrual cycles, pregnancy monitoring, and symptom logging
- **Clinic Referral System**: Connect patients with nearby healthcare facilities
- **Educational Content**: Accessible health information in multiple formats

### User Types
- **Patients (Women 15-45)**: Personal health tracking, AI assessments, educational resources
- **Clinicians**: Patient management, risk alerts, analytics dashboard
- **Clinics**: Patient records, referral management, operational tools
- **NGOs & Government**: Regional analytics, program management, public health insights

## 🏗️ Technical Architecture

### Frontend Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom healthcare theme
- **UI Components**: shadcn/ui component library
- **Colors**: Soft pink primary (#E91E63) with accessibility focus

### Backend & Database
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Real-time**: Supabase Realtime subscriptions
- **File Storage**: Supabase Storage

### AI/ML Integration
- **Risk Scoring**: Python FastAPI microservice
- **Models**: Rule-based system with ML enhancement pipeline
- **Deployment**: Docker containers with Kubernetes
- **Monitoring**: Real-time performance and drift detection

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm
- Python 3.9+ (for AI service)
- Docker (optional, for containerized deployment)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-org/cystaniva-web.git
cd cystaniva-web
```

2. **Install frontend dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Configure Supabase**
```bash
# Create Supabase project
# Update .env.local with your Supabase URL and anon key
# Run database migrations (see Database Setup section)
```

5. **Start development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### AI Service Setup (Optional)

1. **Navigate to AI service directory**
```bash
cd ai-service
```

2. **Install Python dependencies**
```bash
pip install -r requirements.txt
```

3. **Start AI service**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## 📊 Database Setup

### Supabase Configuration

1. **Create tables** using the SQL scripts in `docs/database-schema.md`
2. **Enable Row Level Security** (RLS) for data privacy
3. **Set up authentication** policies for different user roles
4. **Configure storage buckets** for file uploads

### Key Tables
- `profiles`: User information and roles
- `health_profiles`: Detailed health data
- `symptom_logs`: Patient-reported symptoms
- `ai_risk_results`: AI assessment outcomes
- `pregnancy_tracking`: Pregnancy monitoring
- `referrals`: Clinic referral system
- `clinics`: Healthcare facility data
- `notifications`: User notifications
- `educational_content`: Learning materials

## 🎨 Design System

### Color Palette
- **Primary**: #E91E63 (Soft Pink)
- **Background**: #FFF7FA (Light Pink)
- **Accent**: #9C27B0 (Purple)
- **Success**: #4CAF50 (Green)
- **Warning**: #FF9800 (Orange)
- **Danger**: #F44336 (Red)

### Typography
- **Font**: Geist Sans (optimized for web)
- **Hierarchy**: Clear heading structure with accessibility focus
- **Readability**: Large touch-friendly buttons and minimal text

### Components
- **Cards**: Soft rounded corners with subtle shadows
- **Buttons**: Large, accessible with clear states
- **Badges**: Color-coded risk indicators (Green/Yellow/Red)
- **Forms**: Mobile-first with clear validation
- **Charts**: Recharts for data visualization

## 🤖 AI Integration

### Risk Assessment Types
1. **Ovarian Cyst Detection**: Pelvic pain, bloating, menstrual patterns
2. **Menstrual Disorder Analysis**: Cycle regularity, bleeding patterns
3. **Fertility Assessment**: Age factors, lifestyle, medical history
4. **Pregnancy Complication Prediction**: Maternal health, symptom monitoring

### Scoring Algorithm
- **Rule-based foundation**: Clinically validated risk factors
- **ML enhancement**: Pattern recognition from historical data
- **Confidence scoring**: Transparency in AI recommendations
- **Urgency classification**: Routine/Soon/Urgent care pathways

### API Integration
```typescript
// Example AI service call
const riskAssessment = await aiService.assessRisk({
  assessment_type: 'ovarian_cyst',
  symptom_data: patientSymptoms,
  health_profile: patientProfile,
  historical_data: symptomHistory
});
```

## 📱 Mobile Optimization

### Performance Features
- **Progressive Web App**: Offline capabilities
- **Image Optimization**: WebP format with lazy loading
- **Code Splitting**: Route-based bundle optimization
- **Caching**: Service worker for critical resources

### Low-Bandwidth Support
- **Data Compression**: Gzip/Brotli compression
- **Minimal JavaScript**: Core functionality first
- **Offline Mode**: Essential features without internet
- **SMS Integration**: Backup communication channel

## 🔒 Security & Privacy

### Data Protection
- **Encryption**: All data encrypted in transit and at rest
- **HIPAA Compliance**: Healthcare data standards
- **Row Level Security**: User-based data access control
- **Audit Logging**: Complete data access tracking

### Privacy Features
- **Consent Management**: Explicit user consent for AI processing
- **Data Anonymization**: PII protection in analytics
- **Right to Deletion**: GDPR-compliant data removal
- **Minimal Data Collection**: Only necessary health information

## 🌍 Accessibility & Localization

### Accessibility
- **WCAG 2.1 AA**: Compliance with web accessibility standards
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Keyboard Navigation**: Full keyboard accessibility
- **High Contrast Mode**: Visual impairment support

### Localization
- **Multi-language Support**: English, French, Arabic, Swahili
- **Cultural Sensitivity**: Context-appropriate health content
- **Regional Adaptation**: Local healthcare facility integration
- **Audio Content**: Spoken educational materials

## 📈 Analytics & Monitoring

### Health Analytics
- **Risk Patterns**: Regional health trend analysis
- **Outcomes Tracking**: Treatment effectiveness monitoring
- **Population Health**: Public health insights
- **Resource Planning**: Healthcare facility optimization

### Technical Monitoring
- **Performance Metrics**: Page load times, API response rates
- **Error Tracking**: Comprehensive error logging
- **User Analytics**: Feature usage and engagement
- **AI Model Performance**: Accuracy and drift monitoring

## 🚀 Deployment

### Production Deployment
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Docker Deployment
```bash
# Build Docker image
docker build -t cystaniva-web .

# Run container
docker run -p 3000:3000 cystaniva-web
```

### Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_AI_SERVICE_URL=your_ai_service_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Code Standards
- **TypeScript**: Strict type checking enabled
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **Husky**: Pre-commit hooks for quality control

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation
- [Database Schema](docs/database-schema.md)
- [AI Integration](docs/ai-integration.md)
- [API Documentation](docs/api.md)
- [Deployment Guide](docs/deployment.md)

### Contact
- **Issues**: [GitHub Issues](https://github.com/your-org/cystaniva-web/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/cystaniva-web/discussions)
- **Email**: support@cystaniva.org

## 🙏 Acknowledgments

- Healthcare providers across Africa for clinical insights
- Open source community for tools and libraries
- Supabase for backend infrastructure
- Vercel for hosting and deployment support

---

**CystaNiva** - Empowering women's health through AI-driven care navigation across Africa.

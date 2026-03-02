import { User, Stethoscope, Building, Handshake, Heart, Shield, Users, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export function UserTypes() {
  const userTypes = [
    {
      icon: User,
      title: "Patients",
      description: "Women aged 15-45 seeking reproductive health support",
      color: "from-primary to-primary/80",
      bgColor: "background",
      borderColor: "border-border",
      features: ["Personal Health Tracking", "AI Risk Assessment", "Educational Resources"]
    },
    {
      icon: Stethoscope,
      title: "Clinicians",
      description: "Doctors and healthcare providers",
      color: "from-primary to-primary/80",
      bgColor: "background",
      borderColor: "border-border",
      features: ["Patient Management", "Diagnostic Tools", "Treatment Planning"]
    },
    {
      icon: Building,
      title: "Clinics",
      description: "Healthcare facilities and hospitals",
      color: "from-primary to-primary/80",
      bgColor: "background",
      borderColor: "border-border",
      features: ["Appointment Scheduling", "Resource Management", "Analytics Dashboard"]
    },
    {
      icon: Handshake,
      title: "Partners",
      description: "NGOs and government organizations",
      color: "from-primary to-primary/80",
      bgColor: "background",
      borderColor: "border-border",
      features: ["Program Management", "Impact Tracking", "Community Outreach"]
    }
  ]

  return (
    <section id="users" className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Who We Serve</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our platform is designed to support the entire healthcare ecosystem with tailored solutions for every user type
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {userTypes.map((userType, index) => (
            <div key={index} className="group">
              <div className={cn(
                "relative overflow-hidden rounded-2xl border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-2",
                userType.bgColor, userType.borderColor
              )}>
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/20 to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-500"></div>
                </div>
                
                {/* Icon container */}
                <div className="relative p-6">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300",
                    userType.color
                  )}>
                    <userType.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {userType.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {userType.description}
                  </p>
                  
                  {/* Feature list */}
                  <div className="space-y-2">
                    {userType.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              {/* Animated indicator */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                    <div className="absolute inset-0 w-2 h-2 bg-primary rounded-full animate-ping opacity-75"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Interactive community section */}
        <div className="mt-16 text-center">
          <div className="bg-card p-8 rounded-2xl border border-border max-w-4xl mx-auto relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-success/10 to-primary/10 rounded-full blur-2xl"></div>
            
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold mb-4 text-primary">
                  Join Our Healthcare Community
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Whether you're a patient seeking care, a clinician providing treatment, or an organization supporting women's health, 
                  CystaNiva is designed to meet your specific needs with secure, reliable, and compassionate healthcare solutions.
                </p>
                
                {/* Trust badges with icons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted border border-border">
                    <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                    <div className="text-left">
                      <div className="text-sm font-semibold text-foreground">Secure</div>
                      <div className="text-xs text-muted-foreground">HIPAA Compliant</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted border border-border">
                    <Zap className="w-5 h-5 text-primary flex-shrink-0" />
                    <div className="text-left">
                      <div className="text-sm font-semibold text-foreground">AI-Powered</div>
                      <div className="text-xs text-muted-foreground">Smart Insights</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted border border-border">
                    <Users className="w-5 h-5 text-primary flex-shrink-0" />
                    <div className="text-left">
                      <div className="text-sm font-semibold text-foreground">24/7</div>
                      <div className="text-xs text-muted-foreground">Always Available</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Interactive visualization */}
              <div className="relative">
                <div className="w-full h-48 rounded-2xl bg-muted border border-border flex items-center justify-center relative overflow-hidden">
                  {/* Central element */}
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div className="text-lg font-semibold text-foreground">Connected Healthcare</div>
                    <div className="text-sm text-muted-foreground">Everyone Working Together</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

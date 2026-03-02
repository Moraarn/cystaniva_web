import { ImageCard } from "@/components/ui/image-card"

export function Features() {
  const features = [
    {
      src: "/images/ai-risk-assessment.png",
      alt: "AI risk assessment technology",
      title: "AI Risk Assessment",
      description: "Early detection of ovarian cysts, menstrual disorders, and pregnancy complications using advanced AI algorithms.",
    },
    {
      src: "/images/mobile-health-app.png",
      alt: "Mobile health application",
      title: "Mobile-First Design",
      description: "Optimized for low-bandwidth environments and mobile browsers across African countries.",
    },
    {
      src: "/images/multi-role-healthcare.png",
      alt: "Multi-role healthcare platform",
      title: "Multi-Role Access",
      description: "Tailored experiences for patients, clinicians, clinics, NGOs, and administrators.",
    },
    {
      src: "/images/health-tracking-dashboard.png",
      alt: "Health tracking dashboard",
      title: "Health Tracking",
      description: "Comprehensive menstrual cycle, pregnancy, and symptom monitoring with personalized insights.",
    },
    {
      src: "/images/clinic-referral-system.png",
      alt: "Clinic referral system",
      title: "Clinic Referrals",
      description: "Connect with nearby healthcare facilities and track referral progress.",
    },
    {
      src: "/images/educational-health-content.png",
      alt: "Educational health content",
      title: "Educational Content",
      description: "Accessible health information in multiple formats including text and audio.",
    }
  ]

  return (
    <section id="features" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Key Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive healthcare solutions designed specifically for women's reproductive health across Africa
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <ImageCard
                src={feature.src}
                alt={feature.alt}
                title={feature.title}
                description={feature.description}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              />
              
              {/* Visual indicator */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center text-sm text-muted-foreground group-hover:text-primary transition-colors">
                  <span>Learn more</span>
                  <div className="ml-2 w-4 h-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                    <div className="w-1 h-1 bg-primary rounded-full group-hover:translate-x-1 transition-transform duration-300"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Image } from "@/components/ui/image"
import { Heart, ArrowRight, Shield, Users } from "lucide-react"

export function CTA() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary to-accent text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-foreground/20 to-transparent"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-primary-foreground/10 rounded-full blur-2xl"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative">
        <div className="max-w-4xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Heart className="h-8 w-8" />
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join CystaNiva Today
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            Start your journey to better reproductive health with AI-powered insights and personalized care. 
            Join thousands of women across Africa taking control of their health.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Link href="/signup">
              <Button variant="secondary" size="lg" className="px-8 bg-background text-foreground hover:bg-background/90 group">
                Sign Up as Patient
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/signup">
              <Button variant="outline" size="lg" className="px-8 border-primary-foreground bg-primary text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm group">
                Register as Clinic
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          {/* Trust indicators with image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto items-center">
            <div className="space-y-6">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Shield className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">Secure & Private</div>
                  <div className="text-sm opacity-80">HIPAA compliant</div>
                </div>
              </div>
              
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Users className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">Expert-Backed</div>
                  <div className="text-sm opacity-80">Clinically validated</div>
                </div>
              </div>
              
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Heart className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">Compassionate Care</div>
                  <div className="text-sm opacity-80">Always here for you</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <Image
                src="/images/healthcare-trust.png"
                alt="Healthcare trust and security"
                className="w-full h-48 object-cover rounded-lg"
                fallback="Healthcare Trust"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

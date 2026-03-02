import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Image } from "@/components/ui/image"
import { Heart, Activity, Shield, Users } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-16 text-center relative">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <Heart className="h-10 w-10 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
              <Activity className="h-3 w-3 text-success-foreground" />
            </div>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            CystaNiva
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Reproductive Health AI Platform for Early Risk Detection, Monitoring, and Care Navigation
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Supporting women's health across Africa with AI-powered insights for ovarian cysts, menstrual disorders, fertility, and pregnancy care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/signup">
              <Button size="lg" className="px-8">
                Get Started
              </Button>
            </Link>
            <Link href="/signup">
              <Button variant="outline" size="lg" className="px-8">
                Learn More
              </Button>
            </Link>
          </div>
          
          {/* Hero Image/Illustration */}
          <div className="relative max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="hidden lg:block">
                <div className="space-y-4">
                  <div className="bg-card p-4 rounded-lg border border-border shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Shield className="h-5 w-5 text-primary" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-sm">AI-Powered</div>
                        <div className="text-xs text-muted-foreground">Risk Assessment</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-card p-4 rounded-lg border border-border shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                        <Users className="h-5 w-5 text-success" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-sm">24/7 Support</div>
                        <div className="text-xs text-muted-foreground">Health Monitoring</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden border border-border shadow-lg">
                  <Image
                    src="/images/hero-womens-health.png"
                    alt="Women receiving healthcare support"
                    className="w-full h-full object-cover"
                    fallback="Women's Health Platform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end">
                    <div className="p-6 text-left">
                      <div className="bg-primary/20 backdrop-blur-sm rounded-lg p-3 inline-block mb-2">
                        <span className="text-primary-foreground text-sm font-medium">AI-Driven Healthcare</span>
                      </div>
                      <h3 className="text-primary-foreground text-xl font-bold mb-1">Empowering Women's Health</h3>
                      <p className="text-primary-foreground/90 text-sm">Across Africa</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="hidden lg:block">
                <div className="space-y-4">
                  <div className="bg-card p-4 rounded-lg border border-border shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                        <Activity className="h-5 w-5 text-warning" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-sm">Real-time</div>
                        <div className="text-xs text-muted-foreground">Health Tracking</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-card p-4 rounded-lg border border-border shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Heart className="h-5 w-5 text-accent" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-sm">Compassionate</div>
                        <div className="text-xs text-muted-foreground">Care Navigation</div>
                      </div>
                    </div>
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

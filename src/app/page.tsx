import { Navbar } from "@/components/layout/navbar"
import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { UserTypes } from "@/components/sections/user-types"
import { CTA } from "@/components/sections/cta"
import { Footer } from "@/components/layout/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <UserTypes />
      <CTA />
      <Footer />
    </div>
  )
}

import { Navbar } from "@/components/navbar"
import { EnhancedHero } from "@/components/enhanced-hero"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { InteractiveFeatures } from "@/components/interactive-features"
import { EnhancedFeatures } from "@/components/enhanced-features"
import { TestimonialsSection } from "@/components/testimonials-section"
import { LiveChatWidget } from "@/components/live-chat-widget"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <EnhancedHero />
      <div style={{ backgroundColor: "var(--section-alt)" }}>
        <AnalyticsDashboard />
      </div>
      <InteractiveFeatures />
      <div style={{ backgroundColor: "var(--section-subtle)" }}>
        <EnhancedFeatures />
      </div>
      <div style={{ backgroundColor: "var(--section-soft)" }}>
        <TestimonialsSection />
      </div>
      <Footer />
      <LiveChatWidget />
    </main>
  )
}

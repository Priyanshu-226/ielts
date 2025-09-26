import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="pt-16 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium text-balance leading-[1.1] tracking-tight">
                Master IELTS with
                <span className="block text-primary font-serif">confidence and precision</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-xl leading-relaxed">
                Transform your English proficiency with our comprehensive IELTS preparation program. Expert guidance,
                personalized learning, and proven results.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group bg-transparent">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-semibold text-foreground">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-foreground">8.5</div>
                <div className="text-sm text-muted-foreground">Avg. Band Score</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-muted to-accent rounded-lg overflow-hidden">
              <img
                src="/modern-classroom-with-students-studying-ielts.jpg"
                alt="IELTS students in modern classroom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-lg p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-muted/50 rounded-full flex items-center justify-center">
                  <span className="text-muted-foreground font-semibold">8.5</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-card-foreground">Band Score Prediction</div>
                  <div className="text-xs text-muted-foreground">Real-time feedback</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

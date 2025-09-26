import { Card, CardContent } from "@/components/ui/card"
import { Mic, FileText, Brain, Target } from "lucide-react"

const features = [
  {
    icon: Mic,
    title: "Speaking Practice",
    description:
      "Interactive speaking sessions with expert feedback and pronunciation analysis to boost your confidence.",
  },
  {
    icon: FileText,
    title: "Mock Tests",
    description:
      "Comprehensive practice tests that simulate real IELTS conditions with detailed performance analytics.",
  },
  {
    icon: Brain,
    title: "Band Score Prediction",
    description: "Advanced technology predicts your band score and provides personalized improvement recommendations.",
  },
  {
    icon: Target,
    title: "Targeted Learning",
    description: "Customized study plans based on your strengths and weaknesses to maximize your score potential.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-light text-balance">Our comprehensive approach</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Everything you need to achieve your target IELTS band score with confidence and precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow bg-card">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-muted/50 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium text-card-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

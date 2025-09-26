import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Xin Jiping",
    country: "Japan",
    score: "8.5",
    text: "The feedback system helped me identify my weak points and improve systematically. I achieved my target score in just 3 months!",
    avatar: "/professional-asian-woman-headshot.jpg",
  },
  {
    name: "Ahmed",
    country: "Pakistan",
    score: "7.5",
    text: "The mock tests were incredibly realistic. The speaking practice sessions gave me the confidence I needed for the actual exam.",
    avatar: "/professional-middle-eastern-man.png",
  },
  {
    name: "Maria",
    country: "USA",
    score: "8.0",
    text: "Excellent teaching methodology and personalized attention. The instructors really understand what students need to succeed.",
    avatar: "/professional-hispanic-woman-headshot.png",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-light text-balance">
            Success stories from our <span className="text-warm-orange">students</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Join thousands of students who have achieved their dream IELTS scores with our proven methodology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border border-warm-orange/20 shadow-sm bg-card hover:border-warm-orange/40 transition-colors"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warm-orange text-warm-orange" />
                  ))}
                </div>

                <p className="text-card-foreground leading-relaxed">"{testimonial.text}"</p>

                <div className="flex items-center gap-3 pt-4 border-t border-warm-orange/20">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-card-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.country} • Band Score:{" "}
                      <span className="text-warm-orange font-medium">{testimonial.score}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

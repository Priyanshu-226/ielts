"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CourseBookingModal } from "./course-booking-modal"
import {
  Mic,
  FileText,
  Brain,
  Target,
  Zap,
  Users,
  Award,
  TrendingUp,
  PlayCircle,
  CheckCircle,
  Star,
} from "lucide-react"

export function EnhancedFeatures() {
  const features = [
    {
      icon: Mic,
      title: "Speaking Practice",
      description:
        "Get real-time feedback on pronunciation, fluency, and grammar with our advanced speech analysis technology.",
      benefits: ["Real-time pronunciation feedback", "Fluency scoring", "Grammar correction", "Accent training"],
      popular: false,
    },
    {
      icon: FileText,
      title: "Smart Writing Assistant",
      description: "Improve your writing with intelligent analysis, task response evaluation, and coherence scoring.",
      benefits: ["Task achievement analysis", "Coherence & cohesion", "Lexical resource check", "Grammar accuracy"],
      popular: true,
    },
    {
      icon: Brain,
      title: "Adaptive Learning System",
      description: "Personalized study plans that adapt to your learning pace and identify areas for improvement.",
      benefits: ["Personalized study plans", "Weakness identification", "Progress tracking", "Smart recommendations"],
      popular: false,
    },
    {
      icon: Target,
      title: "Band Score Prediction",
      description: "Accurate band score predictions based on your performance across all four IELTS skills.",
      benefits: ["Real-time predictions", "Skill-wise breakdown", "Progress visualization", "Goal tracking"],
      popular: false,
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-warm-orange-light text-warm-orange border-warm-orange/20">
            <Zap className="h-3 w-3 mr-1" />
            Advanced Features
          </Badge>
          <h2 className="text-4xl font-serif font-bold mb-4">Professional IELTS Preparation Tools</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience comprehensive IELTS preparation with our advanced platform designed to maximize your success
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group h-full flex flex-col"
              >
                {feature.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-warm-orange text-white border-0">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-warm-orange-light group-hover:bg-warm-orange/10 transition-colors">
                      <Icon className="h-6 w-6 text-warm-orange" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 flex-1 flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                    {feature.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-warm-orange flex-shrink-0" />
                        <span className="text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4 mt-auto">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent hover:bg-warm-orange-light">
                      <PlayCircle className="h-4 w-4 mr-2" />
                      Try Demo
                    </Button>
                    <CourseBookingModal>
                      <Button size="sm" className="flex-1 bg-warm-orange hover:bg-warm-orange-hover text-white">
                        Get Started
                      </Button>
                    </CourseBookingModal>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2 p-4 rounded-lg bg-warm-orange-light">
            <div className="text-3xl font-bold text-warm-orange">15,000+</div>
            <div className="text-sm text-muted-foreground">Students Trained</div>
            <div className="flex items-center justify-center gap-1">
              <TrendingUp className="h-4 w-4 text-warm-orange" />
              <span className="text-xs text-muted-foreground">+25% this month</span>
            </div>
          </div>
          <div className="space-y-2 p-4 rounded-lg bg-warm-orange-light">
            <div className="text-3xl font-bold text-warm-orange">95%</div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
            <div className="flex items-center justify-center gap-1">
              <Award className="h-4 w-4 text-warm-orange" />
              <span className="text-xs text-muted-foreground">Industry Leading</span>
            </div>
          </div>
          <div className="space-y-2 p-4 rounded-lg bg-warm-orange-light">
            <div className="text-3xl font-bold text-warm-orange">8.2</div>
            <div className="text-sm text-muted-foreground">Avg Band Score</div>
            <div className="flex items-center justify-center gap-1">
              <Target className="h-4 w-4 text-warm-orange" />
              <span className="text-xs text-muted-foreground">Above Average</span>
            </div>
          </div>
          <div className="space-y-2 p-4 rounded-lg bg-warm-orange-light">
            <div className="text-3xl font-bold text-warm-orange">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
            <div className="flex items-center justify-center gap-1">
              <Users className="h-4 w-4 text-warm-orange" />
              <span className="text-xs text-muted-foreground">Always Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

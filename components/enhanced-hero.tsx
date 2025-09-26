"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CourseBookingModal } from "./course-booking-modal"
import { Play, Users, TrendingUp, ArrowRight, CheckCircle } from "lucide-react"

export function EnhancedHero() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-slate-900 dark:to-slate-800"></div>

      <div className="absolute top-32 right-16 animate-float" style={{ animationDelay: "2s" }}>
        <Card className="glass-effect p-4 border-orange-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-orange-600 dark:text-slate-400" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">15K+ Students</span>
          </div>
        </Card>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-serif font-bold leading-tight text-slate-900 dark:text-slate-100">
                Master IELTS with <span className="text-orange-600 dark:text-orange-400">Confidence</span> and{" "}
                <span className="text-amber-600 dark:text-amber-400">Precision</span>
              </h1>

              <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
                Join thousands of successful students who achieved their dream band scores with our comprehensive IELTS
                preparation platform.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Personalized Feedback",
                "Real IELTS Simulations",
                "Expert Instructor Support",
                "Guaranteed Score Improvement",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-orange-500 dark:text-orange-400" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <CourseBookingModal>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white border-0 group"
                >
                  Start Your Journey
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CourseBookingModal>

              <Button
                size="lg"
                variant="outline"
                className="border-orange-300 dark:border-slate-600 bg-transparent text-orange-700 dark:text-slate-300 hover:bg-orange-50 dark:hover:bg-slate-800"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                <Play className={`h-4 w-4 mr-2 ${isPlaying ? "animate-pulse" : ""}`} />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-orange-200 dark:border-slate-700">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">8.5</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Avg Band Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warm-orange dark:text-warm-orange">95%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">15K+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Happy Students</div>
              </div>
            </div>
          </div>

          {/* Right Content - Interactive Dashboard Preview */}
          <div className="relative">
            <Card className="border-orange-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Band Score Prediction</h3>
                <div className="px-2 py-1 bg-orange-100 dark:bg-slate-800 text-orange-700 dark:text-slate-300 text-xs rounded-md flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Live
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Speaking</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-primary rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">7.5</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm">Writing</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-2/3 h-full bg-primary rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">7.0</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm">Reading</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-5/6 h-full bg-primary rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">8.0</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm">Listening</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-4/5 h-full bg-primary rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">7.5</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-orange-200 dark:border-slate-700">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">Predicted Overall</span>
                  <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">7.5</div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Based on your recent practice sessions
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

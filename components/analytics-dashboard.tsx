"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, BookOpen, Award, Target, Clock } from "lucide-react"

export function AnalyticsDashboard() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-6">
      <div className="bg-warm-orange-light border border-warm-orange/20 rounded-2xl p-8 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 text-warm-orange">Student Performance Analytics</h2>
              <p className="text-muted-foreground">Track your IELTS preparation progress in real-time</p>
            </div>
            <Badge variant="secondary" className="bg-warm-orange text-white border-warm-orange">
              Live Data
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-warm-orange/20 bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Band Score Progress</p>
                    <p className="text-2xl font-bold text-warm-orange">7.5</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="h-4 w-4 text-warm-orange mr-1" />
                      <span className="text-muted-foreground text-sm">+0.5 this month</span>
                    </div>
                  </div>
                  <Target className="h-8 w-8 text-warm-orange/60" />
                </div>
                <Progress value={75} className="mt-4" />
              </CardContent>
            </Card>

            <Card className="border-warm-orange/20 bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Study Hours</p>
                    <p className="text-2xl font-bold text-warm-orange">124</p>
                    <div className="flex items-center mt-2">
                      <Clock className="h-4 w-4 text-warm-orange mr-1" />
                      <span className="text-muted-foreground text-sm">8h this week</span>
                    </div>
                  </div>
                  <BookOpen className="h-8 w-8 text-warm-orange/60" />
                </div>
                <Progress value={62} className="mt-4" />
              </CardContent>
            </Card>

            <Card className="border-warm-orange/20 bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Mock Tests</p>
                    <p className="text-2xl font-bold text-warm-orange">18</p>
                    <div className="flex items-center mt-2">
                      <Award className="h-4 w-4 text-warm-orange mr-1" />
                      <span className="text-muted-foreground text-sm">95% accuracy</span>
                    </div>
                  </div>
                  <Users className="h-8 w-8 text-warm-orange/60" />
                </div>
                <Progress value={90} className="mt-4" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mic, FileText, Headphones, BookOpen, Brain, Zap, Trophy, PlayCircle, CheckCircle, Clock } from "lucide-react"

export function InteractiveFeatures() {
  const [activeSkill, setActiveSkill] = useState("speaking")

  const skills = [
    {
      id: "speaking",
      name: "Speaking",
      icon: Mic,
      progress: 78,
      description: "Speaking practice with real-time feedback",
      accentColor: "warm-orange",
    },
    {
      id: "writing",
      name: "Writing",
      icon: FileText,
      progress: 65,
      description: "Advanced writing analysis and improvement suggestions",
      accentColor: "warm-orange",
    },
    {
      id: "listening",
      name: "Listening",
      icon: Headphones,
      progress: 82,
      description: "Immersive listening exercises with various accents",
      accentColor: "warm-orange",
    },
    {
      id: "reading",
      name: "Reading",
      icon: BookOpen,
      progress: 71,
      description: "Comprehensive reading comprehension training",
      accentColor: "warm-orange",
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-center mb-4 text-slate-900 dark:text-slate-100">
          Interactive Learning Dashboard
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-center max-w-2xl mx-auto">
          Track your progress across all four IELTS skills with our comprehensive learning platform
        </p>
      </div>

      <Tabs value={activeSkill} onValueChange={setActiveSkill} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8 bg-warm-peach-light">
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <TabsTrigger
                key={skill.id}
                value={skill.id}
                className="flex items-center gap-2 data-[state=active]:bg-warm-amber data-[state=active]:text-white"
              >
                <Icon className={`h-4 w-4 text-${skill.accentColor}`} />
                {skill.name}
              </TabsTrigger>
            )
          })}
        </TabsList>

        {skills.map((skill) => {
          const Icon = skill.icon
          return (
            <TabsContent key={skill.id} value={skill.id} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Progress Card */}
                <Card className="lg:col-span-1 border-slate-200 dark:border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Icon className={`h-5 w-5 text-${skill.accentColor}`} />
                      {skill.name} Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className={`text-3xl font-bold mb-2 text-${skill.accentColor}`}>{skill.progress}%</div>
                      <Progress value={skill.progress} className="mb-4" />
                      <p className="text-sm text-slate-600 dark:text-slate-400">{skill.description}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Current Level</span>
                        <Badge
                          variant="secondary"
                          className={`bg-${skill.accentColor}-light text-${skill.accentColor}`}
                        >
                          Band 7.0
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Target Level</span>
                        <Badge variant="outline" className={`border-${skill.accentColor} text-${skill.accentColor}`}>
                          Band 8.0
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Time to Target</span>
                        <span className="text-slate-600 dark:text-slate-400">3 weeks</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Practice Sessions */}
                <Card className="lg:col-span-2 border-slate-200 dark:border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className={`h-5 w-5 text-${skill.accentColor}`} />
                      Recent Practice Sessions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3].map((session) => (
                        <div
                          key={session}
                          className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full bg-${skill.accentColor}-light`}>
                              <PlayCircle className={`h-4 w-4 text-${skill.accentColor}`} />
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                                {skill.name} Practice #{session}
                              </h4>
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                Completed 2 hours ago • Score: {7.5 + session * 0.1}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="secondary"
                              className={`bg-${skill.accentColor}-light text-${skill.accentColor}`}
                            >
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Complete
                            </Badge>
                            <Button variant="ghost" size="sm" className={`hover:bg-${skill.accentColor}-light`}>
                              Review
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200 dark:border-slate-700 h-full flex flex-col">
                  <CardContent className="p-6 text-center flex-1 flex flex-col">
                    <Zap className={`h-8 w-8 text-${skill.accentColor} mx-auto mb-3`} />
                    <h3 className="font-semibold mb-2 text-slate-900 dark:text-slate-100">Quick Practice</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-1">
                      5-minute {skill.name.toLowerCase()} exercise
                    </p>
                    <Button
                      size="sm"
                      className={`w-full bg-${skill.accentColor} hover:bg-${skill.accentColor}/90 text-white mt-auto`}
                    >
                      Start Now
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200 dark:border-slate-700 h-full flex flex-col">
                  <CardContent className="p-6 text-center flex-1 flex flex-col">
                    <Trophy className={`h-8 w-8 text-${skill.accentColor} mx-auto mb-3`} />
                    <h3 className="font-semibold mb-2 text-slate-900 dark:text-slate-100">Mock Test</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-1">
                      Full {skill.name.toLowerCase()} simulation
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      className={`w-full border-${skill.accentColor} text-${skill.accentColor} hover:bg-${skill.accentColor}-light mt-auto`}
                    >
                      Take Test
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200 dark:border-slate-700 h-full flex flex-col">
                  <CardContent className="p-6 text-center flex-1 flex flex-col">
                    <Clock className={`h-8 w-8 text-${skill.accentColor} mx-auto mb-3`} />
                    <h3 className="font-semibold mb-2 text-slate-900 dark:text-slate-100">Timed Challenge</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-1">Beat your best time</p>
                    <Button
                      size="sm"
                      variant="secondary"
                      className={`w-full bg-${skill.accentColor}-light text-${skill.accentColor} hover:bg-${skill.accentColor}/20 mt-auto`}
                    >
                      Challenge
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}

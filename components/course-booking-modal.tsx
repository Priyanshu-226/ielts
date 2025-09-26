"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Star } from "lucide-react"

interface CourseBookingModalProps {
  children: React.ReactNode
}

export function CourseBookingModal({ children }: CourseBookingModalProps) {
  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedTime, setSelectedTime] = useState("")

  const courses = [
    { id: "intensive", name: "Intensive IELTS Prep", duration: "4 weeks", price: "5000/-", rating: 4.9 },
    { id: "speaking", name: "Speaking Mastery", duration: "5 weeks", price: "5500/-", rating: 4.8 },
    { id: "writing", name: "Writing Excellence", duration: "3 weeks", price: "4000/-", rating: 4.7 },
    { id: "complete", name: "Complete IELTS Course", duration: "8 weeks", price: "4500/-", rating: 5.0 },
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-warm-orange">Book Your IELTS Course</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <Label className="text-base font-semibold text-warm-orange">Select Course</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedCourse === course.id
                      ? "border-warm-orange bg-warm-orange/5"
                      : "border-border hover:border-warm-orange/50"
                  }`}
                  onClick={() => setSelectedCourse(course.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{course.name}</h3>
                    <Badge variant="secondary" className="bg-warm-orange/10 text-warm-orange border-warm-orange/20">
                      {course.price}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-warm-orange" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-warm-orange text-warm-orange" />
                      {course.rating}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-warm-orange font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                className="focus:border-warm-orange focus:ring-warm-orange"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-warm-orange font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                className="focus:border-warm-orange focus:ring-warm-orange"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-warm-orange font-medium">
                Phone Number
              </Label>
              <Input
                id="phone"
                placeholder="+1 (555) 123-4567"
                className="focus:border-warm-orange focus:ring-warm-orange"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-warm-orange font-medium">Preferred Time</Label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger className="focus:border-warm-orange focus:ring-warm-orange">
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (9:00 AM - 12:00 PM)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (1:00 PM - 4:00 PM)</SelectItem>
                  <SelectItem value="evening">Evening (5:00 PM - 8:00 PM)</SelectItem>
                  <SelectItem value="weekend">Weekend Sessions</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="target" className="text-warm-orange font-medium">
              Target Band Score
            </Label>
            <Select>
              <SelectTrigger className="focus:border-warm-orange focus:ring-warm-orange">
                <SelectValue placeholder="Select your target score" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6.0">6.0 - Competent User</SelectItem>
                <SelectItem value="6.5">6.5 - Competent User</SelectItem>
                <SelectItem value="7.0">7.0 - Good User</SelectItem>
                <SelectItem value="7.5">7.5 - Good User</SelectItem>
                <SelectItem value="8.0">8.0 - Very Good User</SelectItem>
                <SelectItem value="8.5">8.5+ - Expert User</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="experience" className="text-warm-orange font-medium">
              Previous IELTS Experience
            </Label>
            <Textarea
              id="experience"
              placeholder="Tell us about your English learning background and any previous IELTS attempts..."
              className="min-h-[100px] focus:border-warm-orange focus:ring-warm-orange"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button className="flex-1 bg-gradient-to-r from-warm-orange to-warm-orange/80 hover:from-warm-orange/90 hover:to-warm-orange/70 text-white border-0">
              <Calendar className="h-4 w-4 mr-2" />
              Book Free Consultation
            </Button>
            <Button
              variant="outline"
              className="flex-1 bg-transparent border-warm-orange text-warm-orange hover:bg-warm-orange/5"
            >
              <Users className="h-4 w-4 mr-2" />
              Join Group Session
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

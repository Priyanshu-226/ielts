"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CourseBookingModal } from "./course-booking-modal"
import { Menu, X, GraduationCap } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full glass-effect border-b border-border/50 z-50">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center shadow-sm border border-orange-200 dark:border-orange-700">
                <GraduationCap className="w-6 h-6 text-warm-orange dark:text-warm-orange" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-foreground leading-none">IELTS</span>
                <span className="text-xs font-semibold text-warm-orange dark:text-warm-orange leading-none tracking-widest">
                  EXCELLENCE
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="#home"
                className="text-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors text-sm font-semibold"
              >
                Home
              </a>
              <a
                href="#courses"
                className="text-muted-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors text-sm font-medium"
              >
                Courses
              </a>
              <a
                href="#dashboard"
                className="text-muted-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors text-sm font-medium"
              >
                Dashboard
              </a>
              <a
                href="#testimonials"
                className="text-muted-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors text-sm font-medium"
              >
                Success Stories
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors text-sm font-medium"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Enhanced CTA Button */}
          <div className="hidden md:block">
            <CourseBookingModal>
              <Button className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-0 shadow-sm hover:bg-slate-800 dark:hover:bg-slate-200 transition-all">
                Book Free Trial
              </Button>
            </CourseBookingModal>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="text-foreground">
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-effect border-t border-border/50 rounded-b-lg">
              <a
                href="#home"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors text-sm font-medium rounded-lg"
              >
                Home
              </a>
              <a
                href="#courses"
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors text-sm font-medium rounded-lg"
              >
                Courses
              </a>
              <a
                href="#dashboard"
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors text-sm font-medium rounded-lg"
              >
                Dashboard
              </a>
              <a
                href="#testimonials"
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors text-sm font-medium rounded-lg"
              >
                Success Stories
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors text-sm font-medium rounded-lg"
              >
                Contact
              </a>
              <div className="px-3 py-2">
                <CourseBookingModal>
                  <Button className="w-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-0">
                    Book Free Trial
                  </Button>
                </CourseBookingModal>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

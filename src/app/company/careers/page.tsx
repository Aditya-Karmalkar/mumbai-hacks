"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Briefcase, MapPin, Clock, Heart, Zap, Users, Laptop } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function CareersPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const openings = [
    {
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Bangalore / Remote",
      type: "Full-time",
      experience: "4-6 years"
    },
    {
      title: "Product Designer",
      department: "Design",
      location: "Mumbai / Remote",
      type: "Full-time",
      experience: "3-5 years"
    },
    {
      title: "Investment Analyst",
      department: "Finance",
      location: "Delhi",
      type: "Full-time",
      experience: "2-4 years"
    },
    {
      title: "Marketing Manager",
      department: "Marketing",
      location: "Bangalore",
      type: "Full-time",
      experience: "3-5 years"
    },
    {
      title: "Data Scientist",
      department: "AI/ML",
      location: "Bangalore / Remote",
      type: "Full-time",
      experience: "3-6 years"
    },
    {
      title: "Customer Success Lead",
      department: "Operations",
      location: "Mumbai",
      type: "Full-time",
      experience: "2-4 years"
    }
  ]

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance for you and your family"
    },
    {
      icon: Laptop,
      title: "Remote Work",
      description: "Flexible work-from-home options"
    },
    {
      icon: Zap,
      title: "Growth Opportunities",
      description: "Learning budget and career development programs"
    },
    {
      icon: Users,
      title: "Great Culture",
      description: "Work with passionate, talented team members"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-950 rounded-full mb-6">
              <Briefcase className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Join Our Team</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Build the Future of Investing
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Join a team that's revolutionizing wealth creation for millions of Indians
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Open Positions</h2>
            <div className="space-y-4">
              {openings.map((job, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold">{job.title}</h3>
                        <Badge>{job.department}</Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          <span>{job.experience}</span>
                        </div>
                      </div>
                    </div>
                    <Button>Apply Now</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Don't See Your Role?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future openings.
              </p>
              <Button size="lg" variant="outline">
                Send Your Resume
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => window.location.href = '/dashboard'}
      />
    </div>
  )
}

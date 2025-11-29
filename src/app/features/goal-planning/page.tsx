"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Target, Home, GraduationCap, Plane, Car, Heart } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function GoalPlanningPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const goalTypes = [
    { icon: Home, title: "Home Purchase", description: "Save for your dream home" },
    { icon: GraduationCap, title: "Education", description: "Fund your children's education" },
    { icon: Plane, title: "Vacation", description: "Plan your dream vacation" },
    { icon: Car, title: "Vehicle", description: "Buy your next car" },
    { icon: Heart, title: "Wedding", description: "Celebrate your special day" },
    { icon: Target, title: "Retirement", description: "Secure your future" }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-950 rounded-full mb-6">
              <Target className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Goal-Based</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Achieve Your Financial Goals
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Set specific goals and get personalized investment plans to achieve them
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {goalTypes.map((goal, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all">
                <goal.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{goal.title}</h3>
                <p className="text-muted-foreground">{goal.description}</p>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">₹50L+</div>
              <p className="text-muted-foreground">Average goal value achieved</p>
            </Card>
            <Card className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">85%</div>
              <p className="text-muted-foreground">Success rate for 5-year goals</p>
            </Card>
            <Card className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <p className="text-muted-foreground">Goals achieved by users</p>
            </Card>
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Start Planning Your Goals Today</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our AI will create a customized investment plan to help you achieve your financial goals faster
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Create Your First Goal
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => window.location.href = '/dashboard/goals'}
      />
    </div>
  )
}

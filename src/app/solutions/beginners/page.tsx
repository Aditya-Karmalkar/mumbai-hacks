"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { GraduationCap, BookOpen, Play, CheckCircle } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function BeginnersPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950 rounded-full mb-6">
              <GraduationCap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Perfect for Beginners</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Start Your Investment Journey
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              No experience needed. We'll guide you every step of the way
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8">
              <BookOpen className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Learn the Basics</h3>
              <p className="text-muted-foreground">
                Comprehensive guides and tutorials on investment fundamentals
              </p>
            </Card>

            <Card className="p-8">
              <Play className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Start Small</h3>
              <p className="text-muted-foreground">
                Begin with as little as ₹500 and grow your portfolio over time
              </p>
            </Card>

            <Card className="p-8">
              <CheckCircle className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Guided Setup</h3>
              <p className="text-muted-foreground">
                Step-by-step onboarding to help you create your first portfolio
              </p>
            </Card>
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8">What You'll Get</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Personalized investment recommendations",
                "Risk-appropriate portfolio allocation",
                "Educational resources and webinars",
                "24/7 customer support",
                "Simple, jargon-free interface",
                "Automatic portfolio rebalancing"
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Begin?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of first-time investors who started their journey with WealthBuddy
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Start Investing Today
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

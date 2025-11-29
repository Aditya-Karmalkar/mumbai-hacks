"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Heart, Home, GraduationCap, Shield, TrendingUp } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function FamiliesPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-950 rounded-full mb-6">
              <Users className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Family Solutions</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Secure Your Family's Future
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Comprehensive wealth planning to protect and grow your family's assets
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="p-8">
              <GraduationCap className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Education Planning</h3>
              <p className="text-muted-foreground">
                Save for your children's education with dedicated goal-based portfolios
              </p>
            </Card>

            <Card className="p-8">
              <Home className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Home Planning</h3>
              <p className="text-muted-foreground">
                Build wealth for your dream home or upgrade
              </p>
            </Card>

            <Card className="p-8">
              <Heart className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Life Insurance</h3>
              <p className="text-muted-foreground">
                Comprehensive insurance solutions to protect your loved ones
              </p>
            </Card>

            <Card className="p-8">
              <Shield className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Emergency Fund</h3>
              <p className="text-muted-foreground">
                Build a safety net for unexpected expenses
              </p>
            </Card>

            <Card className="p-8">
              <TrendingUp className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Retirement Planning</h3>
              <p className="text-muted-foreground">
                Secure a comfortable retirement for you and your spouse
              </p>
            </Card>

            <Card className="p-8">
              <Users className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Legacy Planning</h3>
              <p className="text-muted-foreground">
                Estate planning and wealth transfer strategies
              </p>
            </Card>
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-6">Family-Focused Benefits</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Multiple Goals</h3>
                <p className="text-muted-foreground">
                  Track and manage different goals for each family member in one place
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Joint Accounts</h3>
                <p className="text-muted-foreground">
                  Collaborate with your spouse on investment decisions
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Financial Literacy</h3>
                <p className="text-muted-foreground">
                  Educational resources to teach your children about money
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Tax Planning</h3>
                <p className="text-muted-foreground">
                  Optimize your family's tax situation with smart strategies
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Start Planning Your Family's Future</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of families who trust WealthBuddy with their financial future
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Get Started Today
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

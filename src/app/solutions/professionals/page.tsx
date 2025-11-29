"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Briefcase, TrendingUp, BarChart3, Target, Zap, Shield } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function ProfessionalsPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950 rounded-full mb-6">
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">For Professionals</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Advanced Tools for Serious Investors
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Sophisticated strategies and analytics for experienced investors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="p-8">
              <TrendingUp className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Advanced Analytics</h3>
              <p className="text-muted-foreground">
                In-depth portfolio analysis with custom metrics and benchmarking
              </p>
            </Card>

            <Card className="p-8">
              <BarChart3 className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Custom Strategies</h3>
              <p className="text-muted-foreground">
                Build and backtest your own investment strategies
              </p>
            </Card>

            <Card className="p-8">
              <Target className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Tax Optimization</h3>
              <p className="text-muted-foreground">
                Advanced tax-loss harvesting and planning tools
              </p>
            </Card>

            <Card className="p-8">
              <Zap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">API Access</h3>
              <p className="text-muted-foreground">
                Programmatic access to your portfolio and market data
              </p>
            </Card>

            <Card className="p-8">
              <Shield className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Risk Management</h3>
              <p className="text-muted-foreground">
                Sophisticated risk modeling and hedging strategies
              </p>
            </Card>

            <Card className="p-8">
              <Briefcase className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Priority Support</h3>
              <p className="text-muted-foreground">
                Dedicated account manager and 24/7 priority support
              </p>
            </Card>
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-6 text-center">Professional Features</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Trading & Execution</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Direct market access</li>
                  <li>• Advanced order types</li>
                  <li>• Real-time execution</li>
                  <li>• Limit and stop orders</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Research & Insights</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Institutional-grade research</li>
                  <li>• Custom alerts and notifications</li>
                  <li>• Market sentiment analysis</li>
                  <li>• Sector rotation signals</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Upgrade Your Investment Game</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Access professional-grade tools and strategies trusted by serious investors
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Get Professional Access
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

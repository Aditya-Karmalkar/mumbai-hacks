"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TrendingUp, Zap, BarChart3, Target, Check } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function SmartPortfolioPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950 rounded-full mb-6">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">AI-Powered</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Smart Portfolio Management
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Let AI optimize your investments for maximum returns with minimal risk
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8">
              <Zap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">Automated Rebalancing</h3>
              <p className="text-muted-foreground">
                Our AI continuously monitors your portfolio and automatically rebalances to maintain your target allocation, ensuring optimal performance.
              </p>
            </Card>

            <Card className="p-8">
              <BarChart3 className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">Risk Assessment</h3>
              <p className="text-muted-foreground">
                Advanced algorithms analyze market conditions and adjust your portfolio's risk profile to protect your investments during volatility.
              </p>
            </Card>

            <Card className="p-8">
              <Target className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">Goal-Based Investing</h3>
              <p className="text-muted-foreground">
                Set specific financial goals and let our AI create tailored investment strategies to help you achieve them on time.
              </p>
            </Card>

            <Card className="p-8">
              <TrendingUp className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">Performance Tracking</h3>
              <p className="text-muted-foreground">
                Real-time insights and detailed analytics help you understand your portfolio's performance and make informed decisions.
              </p>
            </Card>
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-none">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">How It Works</h2>
              <div className="space-y-4">
                {[
                  "Connect your investment accounts",
                  "Set your risk tolerance and financial goals",
                  "Our AI analyzes thousands of data points",
                  "Get personalized portfolio recommendations",
                  "Automatic monitoring and rebalancing"
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-lg pt-1">{step}</p>
                  </div>
                ))}
              </div>
              <Button size="lg" className="mt-8" onClick={() => setIsAuthModalOpen(true)}>
                Get Started Now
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

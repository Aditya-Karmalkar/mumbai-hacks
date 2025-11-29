"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LineChart, PieChart, BarChart3, TrendingUp, Activity } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function AnalyticsPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-950 rounded-full mb-6">
              <LineChart className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600">Real-Time Insights</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Advanced Analytics & Insights
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Make informed decisions with comprehensive market data and portfolio analytics
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8">
              <LineChart className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">Performance Tracking</h3>
              <p className="text-muted-foreground">
                Monitor your portfolio's performance with detailed charts and historical data
              </p>
            </Card>

            <Card className="p-8">
              <PieChart className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">Asset Allocation</h3>
              <p className="text-muted-foreground">
                Visualize your investment distribution across different asset classes
              </p>
            </Card>

            <Card className="p-8">
              <BarChart3 className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3">Market Trends</h3>
              <p className="text-muted-foreground">
                Stay updated with real-time market trends and sector performance
              </p>
            </Card>
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8">Key Metrics You'll Track</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { label: "Portfolio Returns", icon: TrendingUp },
                { label: "Risk Analysis", icon: Activity },
                { label: "Asset Performance", icon: BarChart3 },
                { label: "Market Comparison", icon: LineChart }
              ].map((metric, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <metric.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-lg font-semibold">{metric.label}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">See Your Wealth Grow</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Get started today and access powerful analytics to optimize your investment strategy
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                View Dashboard Demo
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

"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TrendingUp, Target, Shield, LineChart, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function FeaturesPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const features = [
    {
      icon: TrendingUp,
      title: "Smart Portfolio",
      description: "AI-driven portfolio optimization that adapts to market conditions",
      href: "/features/smart-portfolio",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Goal Planning",
      description: "Personalized financial goals with intelligent recommendations",
      href: "/features/goal-planning",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Security",
      description: "Bank-grade encryption and regulatory compliance",
      href: "/features/security",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: LineChart,
      title: "Analytics",
      description: "Real-time market insights and performance tracking",
      href: "/features/analytics",
      gradient: "from-orange-500 to-red-500"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Powerful Features for
            <span className="block bg-gradient-to-r from-[#1A73E8] to-[#22D3EE] bg-clip-text text-transparent">
              Smart Investing
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Everything you need to build and manage your wealth with confidence
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Link key={index} href={feature.href}>
                <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold">
                    Learn more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of investors building their wealth with WealthBuddy
          </p>
          <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
            Start Investing Free
          </Button>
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

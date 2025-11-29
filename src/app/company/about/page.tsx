"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Target, Heart, Zap, Shield, Users, TrendingUp } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function AboutPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const values = [
    {
      icon: Shield,
      title: "Trust & Security",
      description: "We prioritize your security and handle your investments with the highest standards of care."
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Every decision we make is guided by what's best for our users and their financial goals."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We leverage cutting-edge AI and technology to provide the best investment experience."
    },
    {
      icon: Target,
      title: "Transparency",
      description: "No hidden fees, no confusing jargon. We believe in complete transparency."
    }
  ]

  const team = [
    { name: "Priya Sharma", role: "CEO & Co-Founder" },
    { name: "Rahul Verma", role: "CTO & Co-Founder" },
    { name: "Anita Desai", role: "Chief Investment Officer" },
    { name: "Vikram Singh", role: "Head of Product" }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              About WealthBuddy
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Making wealth creation accessible to everyone through intelligent technology
            </p>
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-8">
              At WealthBuddy, we believe that everyone deserves access to sophisticated investment strategies. 
              Our mission is to democratize wealth creation by combining artificial intelligence with human expertise, 
              making professional-grade investment management accessible to all Indians.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">50,000+</h3>
                <p className="text-muted-foreground">Happy Investors</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">₹500+ Crores</h3>
                <p className="text-muted-foreground">Assets Managed</p>
              </div>
              <div className="text-center">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">15% Avg.</h3>
                <p className="text-muted-foreground">Annual Returns</p>
              </div>
            </div>
          </Card>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Leadership Team</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4"></div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Be part of India's fastest-growing investment platform and start building your wealth today
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Start Investing Now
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

"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { GraduationCap, Briefcase, Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function SolutionsPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const solutions = [
    {
      icon: GraduationCap,
      title: "For Beginners",
      description: "Start your investment journey with guided onboarding and educational resources",
      href: "/solutions/beginners",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Briefcase,
      title: "For Professionals",
      description: "Advanced tools and strategies for experienced investors",
      href: "/solutions/professionals",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      icon: Users,
      title: "For Families",
      description: "Secure your family's future with comprehensive wealth planning",
      href: "/solutions/families",
      gradient: "from-purple-500 to-pink-500"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Solutions for Every
              <span className="block bg-gradient-to-r from-[#1A73E8] to-[#22D3EE] bg-clip-text text-transparent">
                Investment Journey
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Whether you're just starting or managing complex portfolios, we have the right solution for you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {solutions.map((solution, index) => (
              <Link key={index} href={solution.href}>
                <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <solution.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {solution.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold">
                    Learn more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Not Sure Where to Start?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Take our quick assessment to find the perfect solution for your needs
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Get Personalized Recommendations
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

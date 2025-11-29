"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Building2, Users, Briefcase, Mail, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function CompanyPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const companyLinks = [
    {
      icon: Building2,
      title: "About Us",
      description: "Learn about our mission, vision, and the team behind WealthBuddy",
      href: "/company/about",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Briefcase,
      title: "Careers",
      description: "Join our team and help shape the future of investment technology",
      href: "/company/careers",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Mail,
      title: "Contact",
      description: "Get in touch with us for partnerships, press, or general inquiries",
      href: "/company/contact",
      gradient: "from-green-500 to-emerald-500"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Welcome to
              <span className="block bg-gradient-to-r from-[#1A73E8] to-[#22D3EE] bg-clip-text text-transparent">
                WealthBuddy
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              We're on a mission to democratize wealth creation through intelligent investment technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {companyLinks.map((link, index) => (
              <Link key={index} href={link.href}>
                <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${link.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <link.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {link.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold">
                    Learn more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <p className="text-muted-foreground">Active Investors</p>
            </Card>
            <Card className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">₹500Cr+</div>
              <p className="text-muted-foreground">Assets Under Management</p>
            </Card>
            <Card className="p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">4.8★</div>
              <p className="text-muted-foreground">User Rating</p>
            </Card>
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <Users className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Join the WealthBuddy Community</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Be part of thousands of investors who are building wealth with AI-powered investment strategies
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

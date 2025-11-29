"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, HelpCircle, FileText, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function ResourcesPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const resources = [
    {
      icon: BookOpen,
      title: "Blog",
      description: "Investment tips, market insights, and financial advice from our experts",
      href: "/resources/blog",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: HelpCircle,
      title: "Help Center",
      description: "Get answers to common questions and troubleshooting guides",
      href: "/resources/help",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: FileText,
      title: "Guides",
      description: "Comprehensive guides to help you master investing",
      href: "/resources/guides",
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
              Resources to Help You
              <span className="block bg-gradient-to-r from-[#1A73E8] to-[#22D3EE] bg-clip-text text-transparent">
                Invest Smarter
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Everything you need to grow your financial knowledge and make better investment decisions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {resources.map((resource, index) => (
              <Link key={index} href={resource.href}>
                <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${resource.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <resource.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {resource.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold">
                    Explore <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our support team is here to help you with any questions
              </p>
              <Button size="lg" variant="outline">
                Contact Support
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

"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { HelpCircle, Search, CreditCard, Shield, User, Settings, MessageCircle } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function HelpCenterPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const helpCategories = [
    {
      icon: User,
      title: "Getting Started",
      articles: 12,
      topics: ["Creating an account", "Setting up your profile", "First investment"]
    },
    {
      icon: CreditCard,
      title: "Payments & Billing",
      articles: 8,
      topics: ["Adding funds", "Withdrawals", "Payment methods"]
    },
    {
      icon: Shield,
      title: "Security & Privacy",
      articles: 10,
      topics: ["Two-factor authentication", "Data protection", "Account security"]
    },
    {
      icon: Settings,
      title: "Account Management",
      articles: 15,
      topics: ["Profile settings", "Notifications", "Preferences"]
    }
  ]

  const popularQuestions = [
    "How do I start investing with WealthBuddy?",
    "What is the minimum investment amount?",
    "How do I withdraw my funds?",
    "Is my money safe with WealthBuddy?",
    "How are investment recommendations made?",
    "Can I change my investment strategy?"
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-950 rounded-full mb-6">
              <HelpCircle className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Support Center</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              How Can We Help You?
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              Search our knowledge base or browse categories below
            </p>
            
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                type="text"
                placeholder="Search for help articles..."
                className="pl-12 h-14 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {helpCategories.map((category, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-all cursor-pointer group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {category.articles} articles
                    </p>
                    <ul className="space-y-1">
                      {category.topics.map((topic, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground hover:text-primary cursor-pointer">
                          • {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-6 text-center">Popular Questions</h2>
            <div className="space-y-3 max-w-3xl mx-auto">
              {popularQuestions.map((question, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-lg border border-border hover:border-primary hover:bg-muted/50 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{question}</span>
                    <HelpCircle className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <MessageCircle className="w-16 h-16 text-purple-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our support team is available 24/7 to assist you with any questions
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  Start Live Chat
                </Button>
                <Button size="lg" variant="outline">
                  Email Support
                </Button>
              </div>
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

"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, BookOpen, Download, Clock } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function GuidesPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const guides = [
    {
      title: "Complete Beginner's Guide to Investing",
      description: "Everything you need to know to start your investment journey, from basics to your first investment.",
      level: "Beginner",
      duration: "30 min read",
      chapters: 8,
      downloadable: true
    },
    {
      title: "Understanding Mutual Funds in India",
      description: "Comprehensive guide covering types of mutual funds, how they work, and how to choose the right ones.",
      level: "Intermediate",
      duration: "45 min read",
      chapters: 12,
      downloadable: true
    },
    {
      title: "Retirement Planning Strategy Guide",
      description: "Step-by-step guide to planning and securing your retirement with smart investment strategies.",
      level: "All Levels",
      duration: "40 min read",
      chapters: 10,
      downloadable: true
    },
    {
      title: "Tax-Saving Investment Guide",
      description: "Learn how to maximize tax benefits through strategic investments under various sections.",
      level: "Intermediate",
      duration: "35 min read",
      chapters: 9,
      downloadable: true
    },
    {
      title: "Risk Management for Investors",
      description: "Master the art of managing investment risk and protecting your portfolio during market volatility.",
      level: "Advanced",
      duration: "50 min read",
      chapters: 14,
      downloadable: true
    },
    {
      title: "Portfolio Diversification Handbook",
      description: "Learn how to build a well-diversified portfolio across different asset classes and sectors.",
      level: "Intermediate",
      duration: "38 min read",
      chapters: 11,
      downloadable: true
    }
  ]

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'Intermediate':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'Advanced':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950 rounded-full mb-6">
              <FileText className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Educational Resources</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Investment Guides
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              In-depth guides to help you master investing and grow your wealth
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {guides.map((guide, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between mb-4">
                  <Badge className={getLevelColor(guide.level)}>
                    {guide.level}
                  </Badge>
                  {guide.downloadable && (
                    <Download className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                
                <h3 className="text-2xl font-bold mb-3">
                  {guide.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {guide.description}
                </p>
                
                <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{guide.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>{guide.chapters} chapters</span>
                  </div>
                </div>
                
                <Button className="w-full">
                  Read Guide
                </Button>
              </Card>
            ))}
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-none">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Want More Learning Resources?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Sign up to access our complete library of investment guides, webinars, and courses
              </p>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Create Free Account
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

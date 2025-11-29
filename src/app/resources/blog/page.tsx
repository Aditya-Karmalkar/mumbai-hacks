"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function BlogPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const blogPosts = [
    {
      title: "10 Investment Strategies for Beginners in 2024",
      excerpt: "Learn the fundamental strategies that every new investor should know to build a solid financial foundation.",
      category: "Beginner",
      date: "Nov 20, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=400&fit=crop"
    },
    {
      title: "Understanding Market Volatility: A Complete Guide",
      excerpt: "Market ups and downs can be scary. Here's how to navigate volatility and protect your portfolio.",
      category: "Market Insights",
      date: "Nov 18, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop"
    },
    {
      title: "Tax-Efficient Investing: Save More on Your Returns",
      excerpt: "Smart tax strategies can significantly boost your investment returns. Learn how to optimize your portfolio for taxes.",
      category: "Tax Planning",
      date: "Nov 15, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=400&fit=crop"
    },
    {
      title: "The Power of Compound Interest: Real Examples",
      excerpt: "See how compound interest can turn small, regular investments into substantial wealth over time.",
      category: "Financial Education",
      date: "Nov 12, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop"
    },
    {
      title: "Diversification: Why It Matters More Than Ever",
      excerpt: "Learn why spreading your investments across different assets is crucial for long-term success.",
      category: "Strategy",
      date: "Nov 10, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop"
    },
    {
      title: "SIP vs Lump Sum: Which Investment Method is Right?",
      excerpt: "Compare systematic investment plans with lump sum investing to find the best approach for your goals.",
      category: "Investment Tips",
      date: "Nov 8, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950 rounded-full mb-6">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Investment Insights</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              WealthBuddy Blog
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Expert insights, tips, and strategies to help you become a better investor
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {blogPosts.map((post, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                <div className="aspect-video bg-muted overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <Badge className="mb-3">{post.category}</Badge>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline">
              Load More Articles
            </Button>
          </div>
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

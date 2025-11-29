"use client"

import { Header } from '@/components/ui/header-05'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, Lock, Eye, FileCheck, CheckCircle } from 'lucide-react'
import AuthModal from '@/components/AuthModal'
import { useState } from 'react'

export default function SecurityPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const securityFeatures = [
    {
      icon: Lock,
      title: "256-bit Encryption",
      description: "Military-grade encryption protects all your data in transit and at rest"
    },
    {
      icon: Eye,
      title: "Two-Factor Authentication",
      description: "Extra layer of security with 2FA to protect your account"
    },
    {
      icon: FileCheck,
      title: "Regulatory Compliance",
      description: "Fully compliant with SEBI regulations and financial standards"
    },
    {
      icon: Shield,
      title: "Fraud Protection",
      description: "Advanced AI monitors for suspicious activity 24/7"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950 rounded-full mb-6">
              <Shield className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Bank-Grade Security</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Your Security is Our Priority
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              We use industry-leading security measures to protect your investments and personal data
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {securityFeatures.map((feature, index) => (
              <Card key={index} className="p-8">
                <div className="w-14 h-14 rounded-xl bg-green-100 dark:bg-green-900 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>

          <Card className="p-8 sm:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Certifications & Compliance</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {["SEBI Registered", "ISO 27001", "PCI DSS Compliant", "SOC 2 Type II"].map((cert, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="font-semibold">{cert}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-none">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Your Data Privacy Matters</h2>
              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p>We never sell your personal information to third parties</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p>Your financial data is encrypted and stored securely</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p>Regular security audits by independent third parties</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p>24/7 security monitoring and instant alerts</p>
                </div>
              </div>
              <Button size="lg" onClick={() => setIsAuthModalOpen(true)}>
                Start Investing Securely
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

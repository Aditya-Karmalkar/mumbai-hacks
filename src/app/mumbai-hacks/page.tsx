"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Users, Code, Zap, Search, Bot, GitBranch, Play, ExternalLink, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/ui/header-05'

export default function MumbaiHacksPage() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const team = [
    { name: 'Aditya Karmalkar', role: 'Student Developer', image: '💻', skills: ['Next.js', 'AI Integration', 'UI/UX'] },
    { name: 'Aman Patwegar', role: 'Student Developer', image: '🤖', skills: ['Python', 'LLMs', 'Data Science'] },
    { name: 'Shreyash Sule', role: 'Student Developer', image: '🗄️', skills: ['Node.js', 'APIs', 'Database'] },
    { name: 'Krishna Patil', role: 'Student Developer', image: '☁️', skills: ['Cloud', 'CI/CD', 'Security'] },
  ]

  const technologies = [
    {
      name: 'Horizonos',
      description: 'AI infrastructure for intelligent model routing and optimization',
      icon: Zap,
      color: 'from-[#1A73E8] to-[#06B6D4]',
      features: ['Model Switching', 'Cost Optimization', 'Performance Analytics'],
    },
    {
      name: 'Nugen',
      description: 'Powerful search engine for financial data and market insights',
      icon: Search,
      color: 'from-[#10B981] to-[#22D3EE]',
      features: ['Real-time Search', 'Multi-source Data', 'Smart Filtering'],
    },
    {
      name: 'Neysa',
      description: 'Autonomous agent orchestration for investment workflows',
      icon: Bot,
      color: 'from-[#F59E0B] to-[#EF4444]',
      features: ['Agent Management', 'Workflow Automation', 'Smart Triggers'],
    },
    {
      name: 'Pipeshift',
      description: 'Data pipeline and integration framework',
      icon: GitBranch,
      color: 'from-[#8B5CF6] to-[#EC4899]',
      features: ['Data Connectors', 'ETL Pipelines', 'API Integration'],
    },
  ]

  const achievements = [
    { metric: '100%', label: 'Feature Completion', icon: CheckCircle2 },
    { metric: '4', label: 'AI Integrations', icon: Zap },
    { metric: '24hrs', label: 'Development Time', icon: Code },
    { metric: '∞', label: 'Innovation', icon: Sparkles },
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header onAuthClick={() => {}} />

      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#1A73E8] via-[#06B6D4] to-[#22D3EE] text-white py-20">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }} />
          </div>
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
              <Badge className="bg-white/20 text-white border-white/30 mb-6 text-lg px-6 py-2">
                <Trophy className="w-5 h-5 mr-2" />
                Mumbai Hacks 2025
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                WealthBuddy
              </h1>
              <p className="text-2xl md:text-3xl font-light mb-8">
                Autonomous Investment Planner
              </p>
              <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
                Built by <span className="font-semibold">CrewX</span> • Powered by Horizonos, Nugen, Neysa & Pipeshift
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-white text-[#1A73E8] hover:bg-white/90 text-lg px-8">
                    View Live Demo
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Pitch
                </Button>
              </div>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {achievements.map((achievement) => (
                <Card key={achievement.label} className="p-6 bg-white/10 backdrop-blur-lg border-white/20 text-center">
                  <achievement.icon className="w-8 h-8 mx-auto mb-3 text-white" />
                  <div className="text-4xl font-bold mb-2">{achievement.metric}</div>
                  <div className="text-sm text-white/80">{achievement.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="p-8 bg-white border border-[#E5E7EB]">
                <div className="w-12 h-12 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h2 className="text-3xl font-bold text-[#0F172A] mb-4">The Problem</h2>
                <ul className="space-y-3 text-[#4B5563]">
                  <li className="flex items-start gap-3">
                    <span className="text-[#EF4444] mt-1">●</span>
                    <span>Traditional investment planning requires extensive financial knowledge and time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#EF4444] mt-1">●</span>
                    <span>Manual portfolio management is inefficient and prone to emotional decisions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#EF4444] mt-1">●</span>
                    <span>Limited access to AI-powered financial insights for retail investors</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#EF4444] mt-1">●</span>
                    <span>Fragmented tools make it difficult to track goals and optimize returns</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-[#10B981]/5 to-[#22D3EE]/5 border border-[#10B981]/20">
                <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#22D3EE] rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">💡</span>
                </div>
                <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Our Solution</h2>
                <ul className="space-y-3 text-[#4B5563]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] mt-1 flex-shrink-0" />
                    <span>AI-powered autonomous investment planning that learns from your goals</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] mt-1 flex-shrink-0" />
                    <span>Intelligent agents that automate portfolio management and rebalancing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] mt-1 flex-shrink-0" />
                    <span>Real-time market insights powered by advanced search technology</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] mt-1 flex-shrink-0" />
                    <span>Unified platform for goal tracking, analytics, and automated investing</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Technologies Used */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#0F172A] mb-4">Technology Stack</h2>
              <p className="text-xl text-[#4B5563]">Powered by cutting-edge AI infrastructure and tools</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {technologies.map((tech) => (
                <Card key={tech.name} className="p-8 bg-white border border-[#E5E7EB] hover:shadow-xl transition-all">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-14 h-14 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <tech.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#0F172A] mb-2">{tech.name}</h3>
                      <p className="text-[#4B5563]">{tech.description}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {tech.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-[#4B5563]">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${tech.color}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture Diagram */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#0F172A] mb-4">System Architecture</h2>
              <p className="text-xl text-[#4B5563]">How everything works together</p>
            </div>

            <Card className="p-8 bg-white border border-[#E5E7EB]">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Frontend */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1A73E8] to-[#06B6D4] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Code className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-[#0F172A] mb-2">Frontend</h4>
                  <Badge variant="outline" className="mb-2">Next.js 15</Badge>
                  <p className="text-sm text-[#4B5563]">React, TypeScript, Tailwind CSS</p>
                </div>

                {/* AI Layer */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] to-[#22D3EE] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-[#0F172A] mb-2">AI Layer</h4>
                  <Badge variant="outline" className="mb-2">Horizonos</Badge>
                  <p className="text-sm text-[#4B5563]">Model routing, optimization</p>
                </div>

                {/* Search & Data */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#F59E0B] to-[#EF4444] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-[#0F172A] mb-2">Search & Data</h4>
                  <Badge variant="outline" className="mb-2">Nugen + Pipeshift</Badge>
                  <p className="text-sm text-[#4B5563]">Market data, pipelines</p>
                </div>

                {/* Agents */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-[#0F172A] mb-2">Automation</h4>
                  <Badge variant="outline" className="mb-2">Neysa</Badge>
                  <p className="text-sm text-[#4B5563]">Agent workflows, orchestration</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-[#F9FAFB] rounded-lg">
                <h4 className="font-semibold text-[#0F172A] mb-3">Data Flow</h4>
                <div className="flex items-center justify-between text-sm text-[#4B5563]">
                  <span>User Input</span>
                  <span>→</span>
                  <span>Nugen Search</span>
                  <span>→</span>
                  <span>Horizonos AI</span>
                  <span>→</span>
                  <span>Neysa Agents</span>
                  <span>→</span>
                  <span>Pipeshift</span>
                  <span>→</span>
                  <span>Action</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#0F172A] mb-4">Meet Team CrewX</h2>
              <p className="text-xl text-[#4B5563]">The minds behind WealthBuddy</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {team.map((member) => (
                <Card key={member.name} className="p-6 bg-white border border-[#E5E7EB] text-center hover:shadow-lg transition-all">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#1A73E8] to-[#06B6D4] rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                    {member.image}
                  </div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-1">{member.name}</h3>
                  <p className="text-sm text-[#1A73E8] mb-4">{member.role}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs border-[#E5E7EB]">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Video */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#0F172A] mb-4">Project Demo</h2>
              <p className="text-xl text-[#4B5563]">See WealthBuddy in action</p>
            </div>

            <Card className="p-4 bg-white border border-[#E5E7EB]">
              <div className="aspect-video bg-gradient-to-br from-[#1A73E8] to-[#06B6D4] rounded-lg flex items-center justify-center relative overflow-hidden">
                {!isVideoPlaying ? (
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="relative z-10 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                  >
                    <Play className="w-8 h-8 text-[#1A73E8] ml-1" />
                  </button>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-white text-xl">
                    [Demo Video Placeholder]
                  </div>
                )}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                  }} />
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-[#1A73E8] to-[#06B6D4] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Investments?</h2>
            <p className="text-xl text-white/90 mb-8">
              Experience the future of autonomous investment planning with WealthBuddy
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="bg-white text-[#1A73E8] hover:bg-white/90 text-lg px-8">
                  Try Live Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8">
                <ExternalLink className="w-5 h-5 mr-2" />
                View on GitHub
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-[#E5E7EB] py-12 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Trophy className="w-6 h-6 text-[#1A73E8]" />
              <span className="text-xl font-bold text-[#0F172A]">Mumbai Hacks 2025</span>
            </div>
            <p className="text-[#4B5563] mb-4">
              Built with ❤️ by <span className="font-semibold">Team CrewX</span>
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-[#4B5563]">
              <Badge className="bg-white border border-[#E5E7EB] text-[#4B5563]">Horizonos</Badge>
              <Badge className="bg-white border border-[#E5E7EB] text-[#4B5563]">Nugen</Badge>
              <Badge className="bg-white border border-[#E5E7EB] text-[#4B5563]">Neysa</Badge>
              <Badge className="bg-white border border-[#E5E7EB] text-[#4B5563]">Pipeshift</Badge>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
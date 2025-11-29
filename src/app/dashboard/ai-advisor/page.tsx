"use client"

import { AIAdvisor } from '@/components/AIAdvisor'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bot, Sparkles, TrendingUp, Target, Shield, Zap } from 'lucide-react'

export default function AIAdvisorPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1A73E8] to-[#22D3EE] flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Financial Advisor</h1>
            <p className="text-muted-foreground">Get personalized investment advice powered by Neysa AI</p>
          </div>
        </div>
        <Badge className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white border-0">
          <Sparkles className="w-3 h-3 mr-1" />
          Powered by Neysa qwen3-vl-30b-a3b
        </Badge>
      </div>

      {/* Features Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1A73E8]/10 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-[#1A73E8]" />
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-1">Investment Strategies</h3>
              <p className="text-xs text-muted-foreground">Get personalized portfolio recommendations</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#22D3EE]/10 flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5 text-[#22D3EE]" />
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-1">Goal Planning</h3>
              <p className="text-xs text-muted-foreground">Plan your financial goals with AI assistance</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-[#10B981]" />
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-1">Risk Analysis</h3>
              <p className="text-xs text-muted-foreground">Understand and manage investment risks</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-[#F59E0B]" />
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-1">Market Insights</h3>
              <p className="text-xs text-muted-foreground">Stay updated with market trends</p>
            </div>
          </div>
        </Card>
      </div>

      {/* AI Advisor Chat Interface */}
      <AIAdvisor />

      {/* Tips Section */}
      <Card className="p-6 bg-gradient-to-br from-[#1A73E8]/5 to-[#22D3EE]/5 border-[#1A73E8]/20">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#1A73E8]" />
          Tips for Better Advice
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-[#10B981] mt-1">•</span>
            <span>Be specific about your financial goals and timeline</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#10B981] mt-1">•</span>
            <span>Share your risk tolerance (conservative, moderate, or aggressive)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#10B981] mt-1">•</span>
            <span>Mention your investment horizon and liquidity needs</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#10B981] mt-1">•</span>
            <span>Ask follow-up questions for clarity on recommendations</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
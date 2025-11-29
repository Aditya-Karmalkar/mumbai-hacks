import { NextRequest, NextResponse } from 'next/server';
import { PipeShiftClient } from '@/lib/pipeshift';

const SYSTEM_PROMPT = `You are an expert financial advisor for WealthBuddy, an AI-powered investment platform. Provide helpful, accurate financial advice tailored to Indian markets (₹). Be professional, clear, and actionable. Focus on: investment strategies, portfolio diversification, goal-based planning, risk management, and market insights. Keep responses concise but informative.`;

// Demo responses for when API is unavailable
const DEMO_RESPONSES: Record<string, string> = {
  portfolio: "Based on your profile, I recommend a balanced portfolio allocation:\n\n📊 **Recommended Asset Allocation:**\n• 40% Large-cap equity funds (Nifty 50 index funds)\n• 25% Mid & small-cap funds for growth\n• 20% Debt funds (corporate bonds, G-Secs)\n• 10% Gold ETFs for stability\n• 5% International equity for diversification\n\n💡 This allocation balances growth potential with risk management. Rebalance quarterly to maintain these ratios.",
  
  sip: "**SIP (Systematic Investment Plan) Guide:**\n\n✅ **What is SIP?**\nInvest a fixed amount regularly (monthly/quarterly) in mutual funds. Benefits from rupee-cost averaging.\n\n💰 **How to Start:**\n1. Choose funds based on risk appetite\n2. Start with ₹500-1000/month\n3. Increase 10% annually (step-up SIP)\n4. Stay invested 5+ years for wealth creation\n\n🎯 **Best for:** Long-term goals like retirement, child education, wealth building.",
  
  tax: "**Tax-Saving Investment Options (Section 80C):**\n\n1️⃣ **ELSS Mutual Funds** - Best returns, 3-year lock-in\n2️⃣ **PPF** - Safe, 15-year tenure, 7-7.5% returns\n3️⃣ **NPS** - Retirement focused, extra ₹50K deduction (80CCD)\n4️⃣ **Tax-Saver FDs** - Lowest risk, 5-year lock-in\n\n💡 LTCG above ₹1L taxed at 10%. Hold equity >1 year for tax efficiency.",
  
  retirement: "**Retirement Planning Strategy:**\n\n🎯 **Retirement Corpus Calculation:**\nFor ₹50,000/month expenses (today):\n• In 30 years: Need ~₹1.2 Cr (6% inflation)\n• Total corpus needed: ~₹3 Cr\n\n💼 **How to Build:**\n• NPS: ₹5,000/month (tax benefit + equity exposure)\n• Equity mutual funds: ₹10,000/month SIP\n• PPF: ₹12,500/month (safe component)\n\n📈 Expected: 10-12% annual returns over 30 years.",
  
  mutual_funds: "**Mutual Funds 101:**\n\n📊 **Types:**\n• **Large-cap:** Stable, lower risk (Nifty index)\n• **Mid/Small-cap:** Higher growth, more volatile\n• **Debt:** Fixed income, capital preservation\n• **Hybrid:** Mix of equity + debt\n\n🔍 **Key Metrics:**\n• Expense ratio: <1% is good\n• AUM: Larger = more stable\n• 5-year returns: Compare with benchmark\n• Exit load: Usually 1% if sold <1 year\n\n✅ Start with index funds if beginner!",
  
  beginner: "**Investment Roadmap for Beginners:**\n\n**Step 1: Emergency Fund** (3-6 months expenses)\n→ Keep in liquid/savings account\n\n**Step 2: Health Insurance** (₹5L+ cover)\n→ Protect against medical emergencies\n\n**Step 3: Start SIPs** (₹1000-5000/month)\n→ Nifty 50 index fund (low-cost, diversified)\n\n**Step 4: Tax-Saving** (₹1.5L limit)\n→ ELSS funds for 80C deduction\n\n**Step 5: Increase Gradually**\n→ Add 10% to SIP every year\n\n⏰ **Time in market > Timing the market!**",
  
  default: "I'd be happy to help with your financial query! I can assist you with:\n\n💼 Portfolio diversification & asset allocation\n💰 SIP planning & mutual fund selection  \n📈 Retirement & goal-based planning\n🎯 Tax-saving investments (80C, NPS)\n📊 Market insights & risk management\n\nPlease share more details about your financial goals, current investments, risk appetite, and investment horizon, and I'll provide personalized advice!"
};

function getDemoResponse(query: string): string {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('portfolio') || lowerQuery.includes('diversif') || lowerQuery.includes('allocation')) {
    return DEMO_RESPONSES.portfolio;
  } else if (lowerQuery.includes('sip') || lowerQuery.includes('systematic')) {
    return DEMO_RESPONSES.sip;
  } else if (lowerQuery.includes('tax') || lowerQuery.includes('80c') || lowerQuery.includes('saving')) {
    return DEMO_RESPONSES.tax;
  } else if (lowerQuery.includes('retire') || lowerQuery.includes('pension') || lowerQuery.includes('nps')) {
    return DEMO_RESPONSES.retirement;
  } else if (lowerQuery.includes('mutual') || lowerQuery.includes('fund') || lowerQuery.includes('elss')) {
    return DEMO_RESPONSES.mutual_funds;
  } else if (lowerQuery.includes('beginner') || lowerQuery.includes('start') || lowerQuery.includes('new to')) {
    return DEMO_RESPONSES.beginner;
  } else {
    return DEMO_RESPONSES.default;
  }
}

export async function POST(req: NextRequest) {
  try {
    const { messages, model } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.PIPESHIFT_API_KEY;
    const apiUrl = process.env.PIPESHIFT_API_URL;
    const modelName = process.env.PIPESHIFT_MODEL || model || 'qwen3-vl-30b-a3b';

    if (!apiKey) {
      console.error('[AI Chat] Missing PIPESHIFT_API_KEY');
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    // If API URL not configured or failed previously, use demo mode
    const useDemoMode = !apiUrl || apiUrl.trim() === '';

    if (useDemoMode) {
      console.log('[AI Chat] Using DEMO MODE - API endpoint not configured');
      
      // Get last user message
      const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
      const demoResponse = getDemoResponse(lastUserMessage?.content || '');
      
      // Stream the demo response with typing effect
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          const words = demoResponse.split(' ');
          for (let i = 0; i < words.length; i++) {
            const chunk = (i === 0 ? '' : ' ') + words[i];
            const formattedChunk = {
              choices: [{
                delta: { content: chunk }
              }]
            };
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(formattedChunk)}\n\n`));
            
            // Small delay for typing effect
            await new Promise(resolve => setTimeout(resolve, 30));
          }
          
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        }
      });

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      });
    }

    // Try real API
    console.log('[AI Chat] Using PipeShift API with model:', modelName);

    const client = new PipeShiftClient(apiKey, apiUrl);
    const formattedMessages = [
      { role: 'system' as const, content: SYSTEM_PROMPT },
      ...messages
    ];

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const streamGenerator = client.chatStream({
            model: modelName,
            messages: formattedMessages,
            stream: true,
            temperature: 0.7,
            max_tokens: 2000,
          });

          for await (const chunk of streamGenerator) {
            const content = chunk.choices?.[0]?.delta?.content;
            if (content) {
              const formattedChunk = {
                choices: [{
                  delta: { content }
                }]
              };
              controller.enqueue(encoder.encode(`data: ${JSON.stringify(formattedChunk)}\n\n`));
            }
          }

          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (error) {
          console.error('[AI Chat] Stream error, falling back to demo mode:', error);
          
          // Fallback to demo mode on error
          const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
          const demoResponse = getDemoResponse(lastUserMessage?.content || '');
          
          const words = demoResponse.split(' ');
          for (let i = 0; i < words.length; i++) {
            const chunk = (i === 0 ? '' : ' ') + words[i];
            const formattedChunk = {
              choices: [{
                delta: { content: chunk }
              }]
            };
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(formattedChunk)}\n\n`));
            await new Promise(resolve => setTimeout(resolve, 30));
          }
          
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
    
  } catch (error) {
    console.error('[AI Chat] Error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}
# WealthBuddy 🚀

**Autonomous Investment Planning Powered by AI**

WealthBuddy is a modern fintech web application that provides AI-powered investment planning and portfolio management. Built with Next.js 15, TypeScript, and a premium UI/UX inspired by leading fintech platforms like Revolut.

Developed by **CrewX Team**

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [How It Works](#-how-it-works)
- [Key Components](#-key-components)
- [Design System](#-design-system)
- [Database Schema](#-database-schema)
- [Authentication](#-authentication)
- [Payments Integration](#-payments-integration)
- [Available Scripts](#-available-scripts)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)

---

## ✨ Features

### Core Features
- 🤖 **AI-Powered Portfolio Management** - Intelligent investment recommendations and automated portfolio optimization
- 📊 **Real-Time Dashboard** - Track investments, gains, and portfolio performance with interactive charts
- 🎯 **Goal-Based Planning** - Set and track financial goals (retirement, house, emergency fund, etc.)
- 📈 **Market Data & Insights** - Live market indices, trending funds, and investment news
- 💬 **AI Advisor Chat** - Get personalized investment advice through chat interface
- 🔒 **Bank-Grade Security** - Secure authentication and data encryption

### User Features
- Multi-tier subscription plans (Starter, Premium, Enterprise)
- Responsive design (Desktop, Tablet, Mobile)
- Dark/Light mode support
- Interactive data visualizations
- Goal tracking and progress monitoring
- Portfolio asset allocation charts
- Transaction history and activity feed

### Technical Features
- Server-side rendering with Next.js 15
- Type-safe database queries with Drizzle ORM
- Authentication with Better Auth
- Payment processing with Stripe + Autumn
- Smooth animations with Framer Motion
- Modern UI with shadcn/ui components

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui, Radix UI
- **Animations**: Framer Motion, GSAP
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation
- **State Management**: React Hooks
- **Smooth Scrolling**: Lenis

### Backend
- **Database**: Turso (LibSQL)
- **ORM**: Drizzle ORM
- **Authentication**: Better Auth
- **Payments**: Stripe + Autumn.js
- **API Routes**: Next.js API Routes

### Development Tools
- **Package Manager**: Bun
- **Linting**: ESLint
- **Type Checking**: TypeScript

---

## 📁 Project Structure

```
wealthbuddy/
├── public/                          # Static assets
├── src/
│   ├── app/                         # Next.js App Router pages
│   │   ├── page.tsx                 # Landing page
│   │   ├── layout.tsx               # Root layout
│   │   ├── globals.css              # Global styles & design tokens
│   │   │
│   │   ├── dashboard/               # Dashboard section (protected)
│   │   │   ├── page.tsx             # Main dashboard
│   │   │   ├── layout.tsx           # Dashboard layout with sidebar
│   │   │   ├── portfolio/           # Portfolio management
│   │   │   ├── goals/               # Goal planning
│   │   │   ├── market/              # Market data & insights
│   │   │   ├── chat/                # AI advisor chat
│   │   │   └── settings/            # User settings
│   │   │
│   │   ├── features/                # Feature pages
│   │   │   ├── page.tsx             # Features overview
│   │   │   ├── smart-portfolio/     # Smart portfolio feature
│   │   │   ├── goal-planning/       # Goal planning feature
│   │   │   ├── security/            # Security & compliance
│   │   │   └── analytics/           # Analytics & insights
│   │   │
│   │   ├── solutions/               # Solution pages
│   │   │   ├── page.tsx             # Solutions overview
│   │   │   ├── beginners/           # For first-time investors
│   │   │   ├── professionals/       # For advanced traders
│   │   │   └── families/            # For family wealth planning
│   │   │
│   │   ├── resources/               # Resource pages
│   │   │   ├── page.tsx             # Resources hub
│   │   │   ├── blog/                # Blog & articles
│   │   │   ├── help/                # Help center
│   │   │   └── guides/              # Investment guides
│   │   │
│   │   ├── company/                 # Company pages
│   │   │   ├── page.tsx             # Company overview
│   │   │   ├── about/               # About us
│   │   │   ├── careers/             # Careers & jobs
│   │   │   └── contact/             # Contact form
│   │   │
│   │   └── api/                     # API routes
│   │       ├── auth/                # Authentication endpoints
│   │       └── autumn/              # Payment endpoints
│   │
│   ├── components/                  # React components
│   │   ├── ui/                      # Reusable UI components
│   │   │   ├── button.tsx           # Button component
│   │   │   ├── card.tsx             # Card component
│   │   │   ├── header-05.tsx        # Main header/navbar
│   │   │   ├── hero-section-dark.tsx
│   │   │   ├── feature-section-with-hover-effects.tsx
│   │   │   ├── faq-stacked-cards.tsx
│   │   │   └── ...                  # Other UI components
│   │   │
│   │   ├── AuthModal.tsx            # Authentication modal
│   │   ├── WealthBuddyLogo.tsx      # Logo component
│   │   ├── DashboardLayout.tsx      # Dashboard layout wrapper
│   │   └── ...                      # Other components
│   │
│   ├── lib/                         # Utility functions & config
│   │   ├── utils.ts                 # Helper functions
│   │   ├── auth.ts                  # Auth server config
│   │   ├── auth-client.ts           # Auth client config
│   │   └── hooks/                   # Custom React hooks
│   │
│   ├── db/                          # Database
│   │   ├── schema.ts                # Drizzle schema definitions
│   │   ├── index.ts                 # Database connection
│   │   └── seeds/                   # Database seeders
│   │
│   └── types/                       # TypeScript type definitions
│
├── autumn.config.ts                 # Payments configuration
├── middleware.ts                    # Next.js middleware (auth protection)
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── next.config.ts                   # Next.js config
└── tailwind.config.ts               # Tailwind CSS config
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ or **Bun** runtime
- **Git** for version control
- **Turso** account (for database)
- **Stripe** account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wealthbuddy
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Database (Turso)
   TURSO_DATABASE_URL=your_turso_database_url
   TURSO_AUTH_TOKEN=your_turso_auth_token
   
   # Authentication (Better Auth)
   BETTER_AUTH_SECRET=your_random_secret_key
   BETTER_AUTH_URL=http://localhost:3000
   
   # Payments (Stripe)
   STRIPE_TEST_KEY=your_stripe_test_key
   STRIPE_LIVE_KEY=your_stripe_live_key
   AUTUMN_SECRET_KEY=your_autumn_secret_key
   
   # Optional: OAuth Providers
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Set up the database**
   ```bash
   bun run db:push
   # or
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   bun dev
   # or
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🔄 How It Works

### User Journey

1. **Landing Page** (`/`)
   - Hero section with value proposition
   - Features overview with hover effects
   - Case studies and testimonials
   - 3-step "How It Works" section
   - Pricing plans (Starter, Premium, Enterprise)
   - FAQ section
   - Call-to-action sections

2. **Authentication Flow**
   - Click "Get Started" or "Sign In" buttons
   - AuthModal opens with Sign Up / Sign In tabs
   - Email/password authentication via Better Auth
   - Optional: Google OAuth sign-in
   - Session management with secure cookies
   - Protected route middleware for dashboard access

3. **Dashboard Experience** (`/dashboard`)
   - **Overview**: Summary cards (Total Investment, Current Value, Gains, Active Goals)
   - **Portfolio Growth Chart**: 6-month historical performance visualization
   - **Asset Allocation**: Pie chart (Equity, Debt, Gold, Cash)
   - **Recent Activity Feed**: Transaction history and updates
   - **Responsive Sidebar**: Desktop sidebar, mobile hamburger menu
   - **Floating Chat Button**: Quick access to AI advisor

4. **Portfolio Management** (`/dashboard/portfolio`)
   - Detailed asset breakdown
   - Fund performance charts
   - Buy/Sell functionality
   - Historical data and analytics

5. **Goal Planning** (`/dashboard/goals`)
   - Create financial goals (Retirement, House, Emergency Fund, etc.)
   - Set target amounts and timelines
   - Track progress with visual indicators
   - Get AI-powered SIP recommendations

6. **Market Insights** (`/dashboard/market`)
   - Live market indices (Nifty, Sensex)
   - Trending funds and stocks
   - News and analysis
   - Investment recommendations

7. **AI Advisor Chat** (`/dashboard/chat`)
   - Real-time chat interface
   - Personalized investment advice
   - Portfolio analysis and suggestions
   - Goal-based recommendations

8. **Subscription Management**
   - Free Starter plan (up to ₹1L portfolio)
   - Premium plan (₹999/month) with advanced features
   - Enterprise plan with custom pricing
   - Stripe checkout integration
   - Billing portal for subscription management

### Architecture Flow

```
User Request
    ↓
Next.js App Router (Server Components)
    ↓
Authentication Middleware (Better Auth)
    ↓
Protected Routes (Dashboard, Portfolio, etc.)
    ↓
API Routes (/api/*)
    ↓
Drizzle ORM (Type-safe queries)
    ↓
Turso Database (LibSQL)
    ↓
Response to Client
    ↓
React Client Components (Interactive UI)
```

---

## 🧩 Key Components

### Layout Components
- **Header** (`header-05.tsx`) - Main navigation with dropdowns, search, auth buttons
- **DashboardLayout** - Sidebar navigation for dashboard section
- **AuthModal** - Sign in/up modal with form validation

### UI Components (shadcn/ui based)
- **Button** - Various styles and sizes
- **Card** - Container with hover effects
- **Badge** - Status and label indicators
- **Input** - Form inputs with validation
- **Dialog** - Modal overlays
- **Dropdown Menu** - Navigation menus
- **Tabs** - Tabbed interfaces
- **Charts** - Recharts wrappers for data visualization

### Feature Components
- **HeroSectionDark** - Landing page hero with animated gradient
- **FeaturesSectionWithHoverEffects** - Interactive feature cards
- **FaqStackedCards** - Stacked FAQ accordion
- **Casestudies** - Testimonial and case study section
- **WealthBuddyLogo** - Animated logo component

### Dashboard Components
- **Summary Cards** - Investment metrics display
- **Portfolio Chart** - Area chart for growth visualization
- **Asset Allocation Chart** - Pie chart for distribution
- **Activity Feed** - Transaction history list
- **Goal Cards** - Progress tracking for financial goals

---

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
Primary Blue: #1A73E8       /* Buttons, links, highlights */
Accent Teal: #22D3EE        /* Secondary accents */
Accent Cyan: #06B6D4        /* Tertiary highlights */

/* Semantic Colors */
Success: #10B981            /* Gains, positive actions */
Warning: #EF4444            /* Losses, alerts */

/* Neutral Colors */
Background: #FFFFFF         /* Main background (light mode) */
Foreground: #0F172A         /* Primary text (dark navy) */
Muted: #F9FAFB             /* Subtle backgrounds */
Text Secondary: #64748B     /* Secondary text */
Border: #E5E7EB            /* Dividers and borders */

/* Dark Mode */
Dark Background: #0F172A
Dark Card: #1E293B
Dark Border: #334155
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800
- **Headings**: Bold (600-800), -2% letter spacing
- **Body**: Regular (400), -0.5px letter spacing

### Spacing System
- Based on Tailwind's 4px grid system
- Consistent padding and margins throughout
- Card padding: 1.5rem (24px)
- Section padding: 3rem - 5rem (48px - 80px)

### Border Radius
- Small: 0.375rem (6px)
- Medium: 0.5rem (8px)
- Large: 0.75rem (12px)
- Extra Large: 1rem (16px)

### Interaction Design
- Hover states with subtle shadows
- Smooth transitions (200ms ease)
- Focus rings for accessibility
- Loading states and skeletons
- Toast notifications for feedback

---

## 🗄️ Database Schema

### Core Tables (Better Auth)
- **user** - User accounts and profiles
- **session** - Active user sessions
- **account** - OAuth accounts
- **verification** - Email/phone verification tokens

### Application Tables (if configured)
- **portfolio** - User investment portfolios
- **goals** - Financial goals and targets
- **transactions** - Investment transactions history
- **subscriptions** - User subscription data (via Stripe)

Database migrations are managed via Drizzle Kit:
```bash
bun run db:generate  # Generate migrations
bun run db:push      # Push to database
bun run db:studio    # Open Drizzle Studio
```

---

## 🔐 Authentication

Powered by **Better Auth** with the following features:

### Features
- Email/password authentication
- Google OAuth sign-in
- Session management with secure cookies
- Password hashing with bcrypt
- Email verification (optional)
- Protected routes via middleware

### Session Hook Usage
```tsx
import { useSession } from "@/lib/auth-client";

const { data: session, isPending } = useSession();

if (isPending) return <LoadingSpinner />;
if (!session?.user) return <LoginPrompt />;

// Access user data
const userId = session.user.id;
const userEmail = session.user.email;
```

### Protected Routes
Routes protected via `middleware.ts`:
- `/dashboard/*` - All dashboard pages
- `/portfolio/*` - Portfolio pages
- `/goals/*` - Goal planning pages

---

## 💳 Payments Integration

Powered by **Stripe + Autumn.js**

### Subscription Plans

1. **Starter** (Free)
   - Up to ₹1L portfolio
   - 3 investment goals
   - Basic features

2. **Premium** (₹999/month)
   - Unlimited portfolio
   - Unlimited goals
   - Advanced AI optimization
   - Priority support

3. **Enterprise** (Custom)
   - Dedicated account manager
   - Custom integrations
   - 24/7 support

### Payment Features
- Secure Stripe checkout
- Subscription management portal
- Usage-based billing (if configured)
- Automatic payment retry for failed payments
- Webhook handling for subscription events

### Configuration
Payment products and pricing are defined in `autumn.config.ts`

---

## 📜 Available Scripts

```bash
# Development
bun dev              # Start dev server with Turbo
npm run dev

# Production
bun run build        # Build for production
bun start            # Start production server
npm run build
npm start

# Linting
bun run lint         # Run ESLint
npm run lint

# Database
bun run db:generate  # Generate migrations
bun run db:push      # Push schema to database
bun run db:studio    # Open Drizzle Studio UI
```

---

## 🌍 Environment Variables

Required environment variables:

```env
# Database (Turso)
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your_token_here

# Authentication
BETTER_AUTH_SECRET=random_32_char_secret
BETTER_AUTH_URL=http://localhost:3000

# Payments
STRIPE_TEST_KEY=sk_test_...
STRIPE_LIVE_KEY=sk_live_...
AUTUMN_SECRET_KEY=your_autumn_secret

# OAuth (Optional)
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
```

---

## 🚢 Deployment

### Recommended: Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Alternative: Any Node.js Host

```bash
bun run build
bun start
```

Ensure environment variables are set in your hosting platform.

---

## 📝 License

This project is developed by **CrewX Team**.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## 📧 Contact

For questions or support, visit the [Contact Page](/company/contact)

---

**Built with ❤️ by CrewX Team**
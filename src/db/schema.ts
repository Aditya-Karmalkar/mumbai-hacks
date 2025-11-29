import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core';

// Add users table
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  phone: text('phone'),
  riskTolerance: text('risk_tolerance').notNull().default('medium'), // 'low', 'medium', 'high'
  investmentExperience: text('investment_experience').notNull().default('beginner'), // 'beginner', 'intermediate', 'advanced'
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// Add portfolios table
export const portfolios = sqliteTable('portfolios', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull().references(() => users.id),
  portfolioName: text('portfolio_name').notNull(),
  totalValue: real('total_value').notNull().default(0),
  currentReturns: real('current_returns').notNull().default(0),
  targetReturns: real('target_returns').notNull().default(0),
  allocationStrategy: text('allocation_strategy'),
  status: text('status').notNull().default('active'), // 'active', 'paused', 'closed'
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// Add investments table
export const investments = sqliteTable('investments', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  portfolioId: integer('portfolio_id').notNull().references(() => portfolios.id),
  assetName: text('asset_name').notNull(),
  assetType: text('asset_type').notNull(), // 'stocks', 'mutual_funds', 'bonds', 'gold', 'crypto'
  quantity: real('quantity').notNull(),
  purchasePrice: real('purchase_price').notNull(),
  currentPrice: real('current_price').notNull(),
  totalValue: real('total_value').notNull(),
  returnsPercentage: real('returns_percentage').notNull(),
  purchaseDate: text('purchase_date').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// Add goals table
export const goals = sqliteTable('goals', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull().references(() => users.id),
  goalName: text('goal_name').notNull(),
  goalType: text('goal_type').notNull(), // 'retirement', 'vehicle', 'emergency_fund', 'house', 'education', 'travel', 'other'
  targetAmount: real('target_amount').notNull(),
  currentAmount: real('current_amount').notNull().default(0),
  monthlySip: real('monthly_sip').notNull().default(0),
  targetDate: text('target_date').notNull(),
  status: text('status').notNull().default('active'), // 'active', 'achieved', 'paused'
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// Add transactions table
export const transactions = sqliteTable('transactions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull().references(() => users.id),
  portfolioId: integer('portfolio_id').references(() => portfolios.id),
  transactionType: text('transaction_type').notNull(), // 'deposit', 'withdrawal', 'buy', 'sell'
  amount: real('amount').notNull(),
  assetName: text('asset_name'),
  quantity: real('quantity'),
  pricePerUnit: real('price_per_unit'),
  transactionDate: text('transaction_date').notNull(),
  notes: text('notes'),
  createdAt: text('created_at').notNull(),
});

// Add market_indices table
export const marketIndices = sqliteTable('market_indices', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  indexName: text('index_name').notNull().unique(),
  indexValue: real('index_value').notNull(),
  changePercentage: real('change_percentage').notNull(),
  updatedAt: text('updated_at').notNull(),
});
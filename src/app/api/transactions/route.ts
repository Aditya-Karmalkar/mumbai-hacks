import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { transactions, users, portfolios } from '@/db/schema';
import { eq, and, gte, lte, desc } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { transactionType, amount, transactionDate, portfolioId, assetName, quantity, pricePerUnit, notes } = body;

    // Validate required fields
    if (!transactionType) {
      return NextResponse.json(
        { error: 'Transaction type is required', code: 'MISSING_TRANSACTION_TYPE' },
        { status: 400 }
      );
    }

    if (!amount) {
      return NextResponse.json(
        { error: 'Amount is required', code: 'MISSING_AMOUNT' },
        { status: 400 }
      );
    }

    if (!transactionDate) {
      return NextResponse.json(
        { error: 'Transaction date is required', code: 'MISSING_TRANSACTION_DATE' },
        { status: 400 }
      );
    }

    // Security check: reject if userId provided in body
    if ('userId' in body || 'user_id' in body) {
      return NextResponse.json(
        { error: 'User ID cannot be provided in request body', code: 'USER_ID_NOT_ALLOWED' },
        { status: 400 }
      );
    }

    // Validate transactionType enum
    const validTransactionTypes = ['deposit', 'withdrawal', 'buy', 'sell'];
    if (!validTransactionTypes.includes(transactionType)) {
      return NextResponse.json(
        { 
          error: `Invalid transaction type. Must be one of: ${validTransactionTypes.join(', ')}`, 
          code: 'INVALID_TRANSACTION_TYPE' 
        },
        { status: 400 }
      );
    }

    // Validate amount is a positive number
    if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return NextResponse.json(
        { error: 'Amount must be a positive number', code: 'INVALID_AMOUNT' },
        { status: 400 }
      );
    }

    // Validate portfolioId if provided
    if (portfolioId) {
      if (isNaN(parseInt(portfolioId))) {
        return NextResponse.json(
          { error: 'Invalid portfolio ID', code: 'INVALID_PORTFOLIO_ID' },
          { status: 400 }
        );
      }

      const portfolio = await db.select()
        .from(portfolios)
        .where(eq(portfolios.id, parseInt(portfolioId)))
        .limit(1);

      if (portfolio.length === 0) {
        return NextResponse.json(
          { error: 'Portfolio not found', code: 'PORTFOLIO_NOT_FOUND' },
          { status: 404 }
        );
      }
    }

    // Validate quantity and pricePerUnit if provided
    if (quantity !== undefined && quantity !== null && (isNaN(parseFloat(quantity)) || parseFloat(quantity) <= 0)) {
      return NextResponse.json(
        { error: 'Quantity must be a positive number', code: 'INVALID_QUANTITY' },
        { status: 400 }
      );
    }

    if (pricePerUnit !== undefined && pricePerUnit !== null && (isNaN(parseFloat(pricePerUnit)) || parseFloat(pricePerUnit) <= 0)) {
      return NextResponse.json(
        { error: 'Price per unit must be a positive number', code: 'INVALID_PRICE_PER_UNIT' },
        { status: 400 }
      );
    }

    // Prepare insert data
    const insertData: any = {
      transactionType: transactionType.trim(),
      amount: parseFloat(amount),
      transactionDate: transactionDate.trim(),
      createdAt: new Date().toISOString(),
    };

    if (portfolioId) {
      insertData.portfolioId = parseInt(portfolioId);
    }

    if (assetName) {
      insertData.assetName = assetName.trim();
    }

    if (quantity !== undefined && quantity !== null) {
      insertData.quantity = parseFloat(quantity);
    }

    if (pricePerUnit !== undefined && pricePerUnit !== null) {
      insertData.pricePerUnit = parseFloat(pricePerUnit);
    }

    if (notes) {
      insertData.notes = notes.trim();
    }

    // Insert transaction
    const newTransaction = await db.insert(transactions)
      .values(insertData)
      .returning();

    return NextResponse.json(newTransaction[0], { status: 201 });

  } catch (error: any) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error.message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single transaction by ID
    if (id) {
      if (isNaN(parseInt(id))) {
        return NextResponse.json(
          { error: 'Valid ID is required', code: 'INVALID_ID' },
          { status: 400 }
        );
      }

      const transaction = await db.select()
        .from(transactions)
        .where(eq(transactions.id, parseInt(id)))
        .limit(1);

      if (transaction.length === 0) {
        return NextResponse.json(
          { error: 'Transaction not found', code: 'TRANSACTION_NOT_FOUND' },
          { status: 404 }
        );
      }

      return NextResponse.json(transaction[0], { status: 200 });
    }

    // List transactions with filtering and pagination
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');
    const userId = searchParams.get('userId');
    const portfolioId = searchParams.get('portfolioId');
    const transactionType = searchParams.get('transactionType');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let query = db.select().from(transactions);
    const conditions: any[] = [];

    // Filter by userId
    if (userId) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json(
          { error: 'Valid user ID is required', code: 'INVALID_USER_ID' },
          { status: 400 }
        );
      }
      conditions.push(eq(transactions.userId, parseInt(userId)));
    }

    // Filter by portfolioId
    if (portfolioId) {
      if (isNaN(parseInt(portfolioId))) {
        return NextResponse.json(
          { error: 'Valid portfolio ID is required', code: 'INVALID_PORTFOLIO_ID' },
          { status: 400 }
        );
      }
      conditions.push(eq(transactions.portfolioId, parseInt(portfolioId)));
    }

    // Filter by transactionType
    if (transactionType) {
      const validTransactionTypes = ['deposit', 'withdrawal', 'buy', 'sell'];
      if (!validTransactionTypes.includes(transactionType)) {
        return NextResponse.json(
          { 
            error: `Invalid transaction type. Must be one of: ${validTransactionTypes.join(', ')}`, 
            code: 'INVALID_TRANSACTION_TYPE' 
          },
          { status: 400 }
        );
      }
      conditions.push(eq(transactions.transactionType, transactionType));
    }

    // Filter by date range
    if (startDate) {
      conditions.push(gte(transactions.transactionDate, startDate));
    }

    if (endDate) {
      conditions.push(lte(transactions.transactionDate, endDate));
    }

    // Apply conditions if any
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Apply ordering, pagination
    const results = await query
      .orderBy(desc(transactions.transactionDate))
      .limit(limit)
      .offset(offset);

    return NextResponse.json(results, { status: 200 });

  } catch (error: any) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error.message },
      { status: 500 }
    );
  }
}
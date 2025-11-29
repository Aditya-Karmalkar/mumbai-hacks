import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { investments, portfolios } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

const VALID_ASSET_TYPES = ['stocks', 'mutual_funds', 'bonds', 'gold', 'crypto'];

function calculateInvestmentMetrics(quantity: number, purchasePrice: number, currentPrice: number) {
  const totalValue = quantity * currentPrice;
  const returnsPercentage = ((currentPrice - purchasePrice) / purchasePrice) * 100;
  return { totalValue, returnsPercentage };
}

async function validatePortfolioExists(portfolioId: number) {
  const portfolio = await db.select()
    .from(portfolios)
    .where(eq(portfolios.id, portfolioId))
    .limit(1);
  return portfolio.length > 0;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { portfolioId, assetName, assetType, quantity, purchasePrice, currentPrice, purchaseDate } = body;

    // Validate required fields
    if (!portfolioId) {
      return NextResponse.json({ 
        error: "Portfolio ID is required",
        code: "MISSING_PORTFOLIO_ID" 
      }, { status: 400 });
    }

    if (!assetName || typeof assetName !== 'string' || assetName.trim() === '') {
      return NextResponse.json({ 
        error: "Asset name is required",
        code: "MISSING_ASSET_NAME" 
      }, { status: 400 });
    }

    if (!assetType) {
      return NextResponse.json({ 
        error: "Asset type is required",
        code: "MISSING_ASSET_TYPE" 
      }, { status: 400 });
    }

    if (!VALID_ASSET_TYPES.includes(assetType)) {
      return NextResponse.json({ 
        error: `Asset type must be one of: ${VALID_ASSET_TYPES.join(', ')}`,
        code: "INVALID_ASSET_TYPE" 
      }, { status: 400 });
    }

    if (quantity === undefined || quantity === null || isNaN(Number(quantity)) || Number(quantity) <= 0) {
      return NextResponse.json({ 
        error: "Valid quantity greater than 0 is required",
        code: "INVALID_QUANTITY" 
      }, { status: 400 });
    }

    if (purchasePrice === undefined || purchasePrice === null || isNaN(Number(purchasePrice)) || Number(purchasePrice) <= 0) {
      return NextResponse.json({ 
        error: "Valid purchase price greater than 0 is required",
        code: "INVALID_PURCHASE_PRICE" 
      }, { status: 400 });
    }

    if (currentPrice === undefined || currentPrice === null || isNaN(Number(currentPrice)) || Number(currentPrice) <= 0) {
      return NextResponse.json({ 
        error: "Valid current price greater than 0 is required",
        code: "INVALID_CURRENT_PRICE" 
      }, { status: 400 });
    }

    if (!purchaseDate) {
      return NextResponse.json({ 
        error: "Purchase date is required",
        code: "MISSING_PURCHASE_DATE" 
      }, { status: 400 });
    }

    // Validate portfolio exists
    const portfolioExists = await validatePortfolioExists(parseInt(portfolioId));
    if (!portfolioExists) {
      return NextResponse.json({ 
        error: "Portfolio not found",
        code: "PORTFOLIO_NOT_FOUND" 
      }, { status: 400 });
    }

    // Calculate metrics
    const { totalValue, returnsPercentage } = calculateInvestmentMetrics(
      Number(quantity),
      Number(purchasePrice),
      Number(currentPrice)
    );

    const timestamp = new Date().toISOString();

    // Create investment
    const newInvestment = await db.insert(investments)
      .values({
        portfolioId: parseInt(portfolioId),
        assetName: assetName.trim(),
        assetType,
        quantity: Number(quantity),
        purchasePrice: Number(purchasePrice),
        currentPrice: Number(currentPrice),
        totalValue,
        returnsPercentage,
        purchaseDate,
        createdAt: timestamp,
        updatedAt: timestamp
      })
      .returning();

    return NextResponse.json(newInvestment[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single investment by ID
    if (id) {
      if (isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const investment = await db.select()
        .from(investments)
        .where(eq(investments.id, parseInt(id)))
        .limit(1);

      if (investment.length === 0) {
        return NextResponse.json({ 
          error: 'Investment not found',
          code: 'INVESTMENT_NOT_FOUND' 
        }, { status: 404 });
      }

      return NextResponse.json(investment[0], { status: 200 });
    }

    // List investments with filtering and pagination
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');
    const portfolioId = searchParams.get('portfolioId');
    const assetType = searchParams.get('assetType');

    let query = db.select().from(investments);

    // Build where conditions
    const conditions = [];

    if (portfolioId) {
      if (isNaN(parseInt(portfolioId))) {
        return NextResponse.json({ 
          error: "Valid portfolio ID is required",
          code: "INVALID_PORTFOLIO_ID" 
        }, { status: 400 });
      }
      conditions.push(eq(investments.portfolioId, parseInt(portfolioId)));
    }

    if (assetType) {
      if (!VALID_ASSET_TYPES.includes(assetType)) {
        return NextResponse.json({ 
          error: `Asset type must be one of: ${VALID_ASSET_TYPES.join(', ')}`,
          code: "INVALID_ASSET_TYPE" 
        }, { status: 400 });
      }
      conditions.push(eq(investments.assetType, assetType));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    const results = await query.limit(limit).offset(offset);

    return NextResponse.json(results, { status: 200 });

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    // Check if investment exists
    const existing = await db.select()
      .from(investments)
      .where(eq(investments.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ 
        error: 'Investment not found',
        code: 'INVESTMENT_NOT_FOUND' 
      }, { status: 404 });
    }

    const body = await request.json();
    const { assetName, assetType, quantity, purchasePrice, currentPrice, purchaseDate } = body;

    // Validate assetType if provided
    if (assetType && !VALID_ASSET_TYPES.includes(assetType)) {
      return NextResponse.json({ 
        error: `Asset type must be one of: ${VALID_ASSET_TYPES.join(', ')}`,
        code: "INVALID_ASSET_TYPE" 
      }, { status: 400 });
    }

    // Validate numeric fields if provided
    if (quantity !== undefined && (isNaN(Number(quantity)) || Number(quantity) <= 0)) {
      return NextResponse.json({ 
        error: "Valid quantity greater than 0 is required",
        code: "INVALID_QUANTITY" 
      }, { status: 400 });
    }

    if (purchasePrice !== undefined && (isNaN(Number(purchasePrice)) || Number(purchasePrice) <= 0)) {
      return NextResponse.json({ 
        error: "Valid purchase price greater than 0 is required",
        code: "INVALID_PURCHASE_PRICE" 
      }, { status: 400 });
    }

    if (currentPrice !== undefined && (isNaN(Number(currentPrice)) || Number(currentPrice) <= 0)) {
      return NextResponse.json({ 
        error: "Valid current price greater than 0 is required",
        code: "INVALID_CURRENT_PRICE" 
      }, { status: 400 });
    }

    // Build update object
    const updates: any = {
      updatedAt: new Date().toISOString()
    };

    if (assetName !== undefined) {
      if (typeof assetName !== 'string' || assetName.trim() === '') {
        return NextResponse.json({ 
          error: "Valid asset name is required",
          code: "INVALID_ASSET_NAME" 
        }, { status: 400 });
      }
      updates.assetName = assetName.trim();
    }

    if (assetType !== undefined) {
      updates.assetType = assetType;
    }

    if (purchaseDate !== undefined) {
      updates.purchaseDate = purchaseDate;
    }

    // Get current values for calculation
    const currentInvestment = existing[0];
    const finalQuantity = quantity !== undefined ? Number(quantity) : currentInvestment.quantity;
    const finalPurchasePrice = purchasePrice !== undefined ? Number(purchasePrice) : currentInvestment.purchasePrice;
    const finalCurrentPrice = currentPrice !== undefined ? Number(currentPrice) : currentInvestment.currentPrice;

    // Update individual fields if provided
    if (quantity !== undefined) updates.quantity = Number(quantity);
    if (purchasePrice !== undefined) updates.purchasePrice = Number(purchasePrice);
    if (currentPrice !== undefined) updates.currentPrice = Number(currentPrice);

    // Recalculate metrics
    const { totalValue, returnsPercentage } = calculateInvestmentMetrics(
      finalQuantity,
      finalPurchasePrice,
      finalCurrentPrice
    );

    updates.totalValue = totalValue;
    updates.returnsPercentage = returnsPercentage;

    // Update investment
    const updated = await db.update(investments)
      .set(updates)
      .where(eq(investments.id, parseInt(id)))
      .returning();

    return NextResponse.json(updated[0], { status: 200 });

  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    // Check if investment exists
    const existing = await db.select()
      .from(investments)
      .where(eq(investments.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ 
        error: 'Investment not found',
        code: 'INVESTMENT_NOT_FOUND' 
      }, { status: 404 });
    }

    // Delete investment
    const deleted = await db.delete(investments)
      .where(eq(investments.id, parseInt(id)))
      .returning();

    return NextResponse.json({ 
      message: 'Investment deleted successfully',
      investment: deleted[0]
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}
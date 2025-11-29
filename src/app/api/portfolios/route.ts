import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { portfolios, users } from '@/db/schema';
import { eq, and, like, or, desc, asc } from 'drizzle-orm';

const VALID_STATUSES = ['active', 'paused', 'closed'] as const;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single portfolio by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json(
          { error: 'Valid ID is required', code: 'INVALID_ID' },
          { status: 400 }
        );
      }

      const portfolio = await db
        .select()
        .from(portfolios)
        .where(eq(portfolios.id, parseInt(id)))
        .limit(1);

      if (portfolio.length === 0) {
        return NextResponse.json(
          { error: 'Portfolio not found', code: 'NOT_FOUND' },
          { status: 404 }
        );
      }

      return NextResponse.json(portfolio[0], { status: 200 });
    }

    // List portfolios with filtering and pagination
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');

    let query = db.select().from(portfolios);

    // Build where conditions
    const conditions = [];
    
    if (userId) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json(
          { error: 'Valid userId is required', code: 'INVALID_USER_ID' },
          { status: 400 }
        );
      }
      conditions.push(eq(portfolios.userId, parseInt(userId)));
    }

    if (status) {
      if (!VALID_STATUSES.includes(status as any)) {
        return NextResponse.json(
          { error: 'Invalid status value', code: 'INVALID_STATUS' },
          { status: 400 }
        );
      }
      conditions.push(eq(portfolios.status, status));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }

    const results = await query
      .limit(limit)
      .offset(offset)
      .orderBy(desc(portfolios.createdAt));

    return NextResponse.json(results, { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      portfolioName,
      totalValue,
      currentReturns,
      targetReturns,
      allocationStrategy,
      status,
    } = body;

    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required', code: 'MISSING_USER_ID' },
        { status: 400 }
      );
    }

    if (!portfolioName || typeof portfolioName !== 'string' || portfolioName.trim() === '') {
      return NextResponse.json(
        { error: 'portfolioName is required and must be a non-empty string', code: 'MISSING_PORTFOLIO_NAME' },
        { status: 400 }
      );
    }

    // Validate userId is a valid integer
    if (isNaN(parseInt(userId))) {
      return NextResponse.json(
        { error: 'userId must be a valid integer', code: 'INVALID_USER_ID' },
        { status: 400 }
      );
    }

    // Validate user exists
    const userExists = await db
      .select()
      .from(users)
      .where(eq(users.id, parseInt(userId)))
      .limit(1);

    if (userExists.length === 0) {
      return NextResponse.json(
        { error: 'User not found', code: 'USER_NOT_FOUND' },
        { status: 400 }
      );
    }

    // Validate status if provided
    if (status && !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: 'status must be one of: active, paused, closed', code: 'INVALID_STATUS' },
        { status: 400 }
      );
    }

    // Validate numeric fields if provided
    if (totalValue !== undefined && (typeof totalValue !== 'number' || isNaN(totalValue))) {
      return NextResponse.json(
        { error: 'totalValue must be a valid number', code: 'INVALID_TOTAL_VALUE' },
        { status: 400 }
      );
    }

    if (currentReturns !== undefined && (typeof currentReturns !== 'number' || isNaN(currentReturns))) {
      return NextResponse.json(
        { error: 'currentReturns must be a valid number', code: 'INVALID_CURRENT_RETURNS' },
        { status: 400 }
      );
    }

    if (targetReturns !== undefined && (typeof targetReturns !== 'number' || isNaN(targetReturns))) {
      return NextResponse.json(
        { error: 'targetReturns must be a valid number', code: 'INVALID_TARGET_RETURNS' },
        { status: 400 }
      );
    }

    // Prepare insert data with defaults
    const now = new Date().toISOString();
    const insertData = {
      userId: parseInt(userId),
      portfolioName: portfolioName.trim(),
      totalValue: totalValue ?? 0,
      currentReturns: currentReturns ?? 0,
      targetReturns: targetReturns ?? 0,
      allocationStrategy: allocationStrategy?.trim() || null,
      status: status || 'active',
      createdAt: now,
      updatedAt: now,
    };

    const newPortfolio = await db
      .insert(portfolios)
      .values(insertData)
      .returning();

    return NextResponse.json(newPortfolio[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Validate ID
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    // Check if portfolio exists
    const existing = await db
      .select()
      .from(portfolios)
      .where(eq(portfolios.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json(
        { error: 'Portfolio not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const {
      portfolioName,
      totalValue,
      currentReturns,
      targetReturns,
      allocationStrategy,
      status,
    } = body;

    // Validate status if provided
    if (status && !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: 'status must be one of: active, paused, closed', code: 'INVALID_STATUS' },
        { status: 400 }
      );
    }

    // Validate portfolioName if provided
    if (portfolioName !== undefined && (typeof portfolioName !== 'string' || portfolioName.trim() === '')) {
      return NextResponse.json(
        { error: 'portfolioName must be a non-empty string', code: 'INVALID_PORTFOLIO_NAME' },
        { status: 400 }
      );
    }

    // Validate numeric fields if provided
    if (totalValue !== undefined && (typeof totalValue !== 'number' || isNaN(totalValue))) {
      return NextResponse.json(
        { error: 'totalValue must be a valid number', code: 'INVALID_TOTAL_VALUE' },
        { status: 400 }
      );
    }

    if (currentReturns !== undefined && (typeof currentReturns !== 'number' || isNaN(currentReturns))) {
      return NextResponse.json(
        { error: 'currentReturns must be a valid number', code: 'INVALID_CURRENT_RETURNS' },
        { status: 400 }
      );
    }

    if (targetReturns !== undefined && (typeof targetReturns !== 'number' || isNaN(targetReturns))) {
      return NextResponse.json(
        { error: 'targetReturns must be a valid number', code: 'INVALID_TARGET_RETURNS' },
        { status: 400 }
      );
    }

    // Prepare update data
    const updateData: any = {
      updatedAt: new Date().toISOString(),
    };

    if (portfolioName !== undefined) updateData.portfolioName = portfolioName.trim();
    if (totalValue !== undefined) updateData.totalValue = totalValue;
    if (currentReturns !== undefined) updateData.currentReturns = currentReturns;
    if (targetReturns !== undefined) updateData.targetReturns = targetReturns;
    if (allocationStrategy !== undefined) updateData.allocationStrategy = allocationStrategy?.trim() || null;
    if (status !== undefined) updateData.status = status;

    const updated = await db
      .update(portfolios)
      .set(updateData)
      .where(eq(portfolios.id, parseInt(id)))
      .returning();

    return NextResponse.json(updated[0], { status: 200 });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Validate ID
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    // Check if portfolio exists
    const existing = await db
      .select()
      .from(portfolios)
      .where(eq(portfolios.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json(
        { error: 'Portfolio not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const deleted = await db
      .delete(portfolios)
      .where(eq(portfolios.id, parseInt(id)))
      .returning();

    return NextResponse.json(
      {
        message: 'Portfolio deleted successfully',
        portfolio: deleted[0],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}
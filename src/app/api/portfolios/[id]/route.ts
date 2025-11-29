import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { portfolios } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

// Add bearer token validation function
function validateBearerToken(request: NextRequest): NextResponse | null {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'UNAUTHORIZED' 
    }, { status: 401 });
  }
  const token = authHeader.substring(7);
  if (!token || token.trim() === '') {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'UNAUTHORIZED' 
    }, { status: 401 });
  }
  return null;
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const id = params.id;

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
        { error: 'Portfolio not found', code: 'PORTFOLIO_NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json(portfolio[0], { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const id = params.id;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const body = await request.json();

    const existingPortfolio = await db
      .select()
      .from(portfolios)
      .where(eq(portfolios.id, parseInt(id)))
      .limit(1);

    if (existingPortfolio.length === 0) {
      return NextResponse.json(
        { error: 'Portfolio not found', code: 'PORTFOLIO_NOT_FOUND' },
        { status: 404 }
      );
    }

    const allowedFields = [
      'portfolioName',
      'totalValue',
      'currentReturns',
      'targetReturns',
      'allocationStrategy',
      'status'
    ];

    const updates: any = {};

    for (const field of allowedFields) {
      if (field in body) {
        updates[field] = body[field];
      }
    }

    if ('status' in updates) {
      const validStatuses = ['active', 'paused', 'closed'];
      if (!validStatuses.includes(updates.status)) {
        return NextResponse.json(
          { 
            error: `Invalid status value. Must be one of: ${validStatuses.join(', ')}`, 
            code: 'INVALID_STATUS' 
          },
          { status: 400 }
        );
      }
    }

    if ('portfolioName' in updates) {
      if (typeof updates.portfolioName !== 'string' || updates.portfolioName.trim().length === 0) {
        return NextResponse.json(
          { error: 'Portfolio name must be a non-empty string', code: 'INVALID_PORTFOLIO_NAME' },
          { status: 400 }
        );
      }
      updates.portfolioName = updates.portfolioName.trim();
    }

    if ('totalValue' in updates) {
      if (typeof updates.totalValue !== 'number' || updates.totalValue < 0) {
        return NextResponse.json(
          { error: 'Total value must be a non-negative number', code: 'INVALID_TOTAL_VALUE' },
          { status: 400 }
        );
      }
    }

    if ('currentReturns' in updates) {
      if (typeof updates.currentReturns !== 'number') {
        return NextResponse.json(
          { error: 'Current returns must be a number', code: 'INVALID_CURRENT_RETURNS' },
          { status: 400 }
        );
      }
    }

    if ('targetReturns' in updates) {
      if (typeof updates.targetReturns !== 'number') {
        return NextResponse.json(
          { error: 'Target returns must be a number', code: 'INVALID_TARGET_RETURNS' },
          { status: 400 }
        );
      }
    }

    if ('allocationStrategy' in updates && updates.allocationStrategy !== null) {
      if (typeof updates.allocationStrategy !== 'string') {
        return NextResponse.json(
          { error: 'Allocation strategy must be a string or null', code: 'INVALID_ALLOCATION_STRATEGY' },
          { status: 400 }
        );
      }
      updates.allocationStrategy = updates.allocationStrategy.trim();
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: 'No valid fields to update', code: 'NO_FIELDS_TO_UPDATE' },
        { status: 400 }
      );
    }

    updates.updatedAt = new Date().toISOString();

    const updatedPortfolio = await db
      .update(portfolios)
      .set(updates)
      .where(eq(portfolios.id, parseInt(id)))
      .returning();

    if (updatedPortfolio.length === 0) {
      return NextResponse.json(
        { error: 'Portfolio not found', code: 'PORTFOLIO_NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedPortfolio[0], { status: 200 });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const id = params.id;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const existingPortfolio = await db
      .select()
      .from(portfolios)
      .where(eq(portfolios.id, parseInt(id)))
      .limit(1);

    if (existingPortfolio.length === 0) {
      return NextResponse.json(
        { error: 'Portfolio not found', code: 'PORTFOLIO_NOT_FOUND' },
        { status: 404 }
      );
    }

    const deletedPortfolio = await db
      .delete(portfolios)
      .where(eq(portfolios.id, parseInt(id)))
      .returning();

    if (deletedPortfolio.length === 0) {
      return NextResponse.json(
        { error: 'Portfolio not found', code: 'PORTFOLIO_NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: 'Portfolio deleted successfully',
        portfolio: deletedPortfolio[0]
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}
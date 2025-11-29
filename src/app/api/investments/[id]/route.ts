import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { investments } from '@/db/schema';
import { eq } from 'drizzle-orm';

const VALID_ASSET_TYPES = ['stocks', 'mutual_funds', 'bonds', 'gold', 'crypto'];

async function validateToken(request: NextRequest): Promise<boolean> {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  
  const token = authHeader.substring(7);
  
  if (!token) {
    return false;
  }
  
  return true;
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const isAuthenticated = await validateToken(request);
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: 'Authentication required', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const id = params.id;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const investment = await db
      .select()
      .from(investments)
      .where(eq(investments.id, parseInt(id)))
      .limit(1);

    if (investment.length === 0) {
      return NextResponse.json(
        { error: 'Investment not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json(investment[0], { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const isAuthenticated = await validateToken(request);
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: 'Authentication required', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const id = params.id;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const existingInvestment = await db
      .select()
      .from(investments)
      .where(eq(investments.id, parseInt(id)))
      .limit(1);

    if (existingInvestment.length === 0) {
      return NextResponse.json(
        { error: 'Investment not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const {
      assetName,
      assetType,
      quantity,
      purchasePrice,
      currentPrice,
      purchaseDate,
    } = body;

    if (assetType && !VALID_ASSET_TYPES.includes(assetType)) {
      return NextResponse.json(
        {
          error: `Invalid asset type. Must be one of: ${VALID_ASSET_TYPES.join(', ')}`,
          code: 'INVALID_ASSET_TYPE',
        },
        { status: 400 }
      );
    }

    const current = existingInvestment[0];
    const updatedQuantity = quantity !== undefined ? quantity : current.quantity;
    const updatedPurchasePrice = purchasePrice !== undefined ? purchasePrice : current.purchasePrice;
    const updatedCurrentPrice = currentPrice !== undefined ? currentPrice : current.currentPrice;

    const totalValue = updatedQuantity * updatedCurrentPrice;
    const returnsPercentage = ((updatedCurrentPrice - updatedPurchasePrice) / updatedPurchasePrice) * 100;

    const updateData: Record<string, any> = {
      updatedAt: new Date().toISOString(),
      totalValue,
      returnsPercentage,
    };

    if (assetName !== undefined) updateData.assetName = assetName.trim();
    if (assetType !== undefined) updateData.assetType = assetType;
    if (quantity !== undefined) updateData.quantity = quantity;
    if (purchasePrice !== undefined) updateData.purchasePrice = purchasePrice;
    if (currentPrice !== undefined) updateData.currentPrice = currentPrice;
    if (purchaseDate !== undefined) updateData.purchaseDate = purchaseDate;

    const updated = await db
      .update(investments)
      .set(updateData)
      .where(eq(investments.id, parseInt(id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json(
        { error: 'Failed to update investment', code: 'UPDATE_FAILED' },
        { status: 500 }
      );
    }

    return NextResponse.json(updated[0], { status: 200 });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const isAuthenticated = await validateToken(request);
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: 'Authentication required', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const id = params.id;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const existingInvestment = await db
      .select()
      .from(investments)
      .where(eq(investments.id, parseInt(id)))
      .limit(1);

    if (existingInvestment.length === 0) {
      return NextResponse.json(
        { error: 'Investment not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const deleted = await db
      .delete(investments)
      .where(eq(investments.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json(
        { error: 'Failed to delete investment', code: 'DELETE_FAILED' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: 'Investment deleted successfully',
        investment: deleted[0],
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
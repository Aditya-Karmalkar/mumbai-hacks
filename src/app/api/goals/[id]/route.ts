import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { goals } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

const VALID_GOAL_TYPES = ['retirement', 'vehicle', 'emergency_fund', 'house', 'education', 'travel', 'other'];
const VALID_STATUS_VALUES = ['active', 'achieved', 'paused'];

function validateBearerToken(request: NextRequest): NextResponse | null {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'AUTH_REQUIRED' 
    }, { status: 401 });
  }
  const token = authHeader.substring(7);
  if (!token || token.trim() === '') {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'AUTH_REQUIRED' 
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

    const goal = await db
      .select()
      .from(goals)
      .where(eq(goals.id, parseInt(id)))
      .limit(1);

    if (goal.length === 0) {
      return NextResponse.json(
        { error: 'Goal not found', code: 'GOAL_NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json(goal[0], { status: 200 });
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

    const existingGoal = await db
      .select()
      .from(goals)
      .where(eq(goals.id, parseInt(id)))
      .limit(1);

    if (existingGoal.length === 0) {
      return NextResponse.json(
        { error: 'Goal not found', code: 'GOAL_NOT_FOUND' },
        { status: 404 }
      );
    }

    const updates: Record<string, any> = {};

    if (body.goalName !== undefined) {
      if (!body.goalName || typeof body.goalName !== 'string' || body.goalName.trim() === '') {
        return NextResponse.json(
          { error: 'Goal name must be a non-empty string', code: 'INVALID_GOAL_NAME' },
          { status: 400 }
        );
      }
      updates.goalName = body.goalName.trim();
    }

    if (body.goalType !== undefined) {
      if (!VALID_GOAL_TYPES.includes(body.goalType)) {
        return NextResponse.json(
          {
            error: `Goal type must be one of: ${VALID_GOAL_TYPES.join(', ')}`,
            code: 'INVALID_GOAL_TYPE',
          },
          { status: 400 }
        );
      }
      updates.goalType = body.goalType;
    }

    if (body.targetAmount !== undefined) {
      const targetAmount = parseFloat(body.targetAmount);
      if (isNaN(targetAmount) || targetAmount < 0) {
        return NextResponse.json(
          { error: 'Target amount must be a valid non-negative number', code: 'INVALID_TARGET_AMOUNT' },
          { status: 400 }
        );
      }
      updates.targetAmount = targetAmount;
    }

    if (body.currentAmount !== undefined) {
      const currentAmount = parseFloat(body.currentAmount);
      if (isNaN(currentAmount) || currentAmount < 0) {
        return NextResponse.json(
          { error: 'Current amount must be a valid non-negative number', code: 'INVALID_CURRENT_AMOUNT' },
          { status: 400 }
        );
      }
      updates.currentAmount = currentAmount;
    }

    if (body.monthlySip !== undefined) {
      const monthlySip = parseFloat(body.monthlySip);
      if (isNaN(monthlySip) || monthlySip < 0) {
        return NextResponse.json(
          { error: 'Monthly SIP must be a valid non-negative number', code: 'INVALID_MONTHLY_SIP' },
          { status: 400 }
        );
      }
      updates.monthlySip = monthlySip;
    }

    if (body.targetDate !== undefined) {
      if (!body.targetDate || typeof body.targetDate !== 'string') {
        return NextResponse.json(
          { error: 'Target date must be a valid date string', code: 'INVALID_TARGET_DATE' },
          { status: 400 }
        );
      }
      const targetDate = new Date(body.targetDate);
      if (isNaN(targetDate.getTime())) {
        return NextResponse.json(
          { error: 'Target date must be a valid ISO date string', code: 'INVALID_TARGET_DATE' },
          { status: 400 }
        );
      }
      updates.targetDate = body.targetDate;
    }

    if (body.status !== undefined) {
      if (!VALID_STATUS_VALUES.includes(body.status)) {
        return NextResponse.json(
          {
            error: `Status must be one of: ${VALID_STATUS_VALUES.join(', ')}`,
            code: 'INVALID_STATUS',
          },
          { status: 400 }
        );
      }
      updates.status = body.status;
    }

    updates.updatedAt = new Date().toISOString();

    const updated = await db
      .update(goals)
      .set(updates)
      .where(eq(goals.id, parseInt(id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json(
        { error: 'Goal not found', code: 'GOAL_NOT_FOUND' },
        { status: 404 }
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
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const id = params.id;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const existingGoal = await db
      .select()
      .from(goals)
      .where(eq(goals.id, parseInt(id)))
      .limit(1);

    if (existingGoal.length === 0) {
      return NextResponse.json(
        { error: 'Goal not found', code: 'GOAL_NOT_FOUND' },
        { status: 404 }
      );
    }

    const deleted = await db
      .delete(goals)
      .where(eq(goals.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json(
        { error: 'Goal not found', code: 'GOAL_NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: 'Goal deleted successfully',
        goal: deleted[0],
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
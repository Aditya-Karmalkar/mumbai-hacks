import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { goals, users } from '@/db/schema';
import { eq, and, or, like, desc } from 'drizzle-orm';

const VALID_GOAL_TYPES = ['retirement', 'vehicle', 'emergency_fund', 'house', 'education', 'travel', 'other'];
const VALID_STATUSES = ['active', 'achieved', 'paused'];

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

export async function GET(request: NextRequest) {
  try {
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single goal by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: 'Valid ID is required',
          code: 'INVALID_ID' 
        }, { status: 400 });
      }

      const goal = await db.select()
        .from(goals)
        .where(and(
          eq(goals.id, parseInt(id))
        ))
        .limit(1);

      if (goal.length === 0) {
        return NextResponse.json({ 
          error: 'Goal not found',
          code: 'GOAL_NOT_FOUND' 
        }, { status: 404 });
      }

      return NextResponse.json(goal[0], { status: 200 });
    }

    // List goals with filtering and pagination
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');
    const userId = searchParams.get('userId');
    const goalType = searchParams.get('goalType');
    const status = searchParams.get('status');

    let query = db.select().from(goals);
    const conditions = [];

    if (userId) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json({ 
          error: 'Valid userId is required',
          code: 'INVALID_USER_ID' 
        }, { status: 400 });
      }
      conditions.push(eq(goals.userId, parseInt(userId)));
    }

    if (goalType) {
      if (!VALID_GOAL_TYPES.includes(goalType)) {
        return NextResponse.json({ 
          error: 'Invalid goal type',
          code: 'INVALID_GOAL_TYPE' 
        }, { status: 400 });
      }
      conditions.push(eq(goals.goalType, goalType));
    }

    if (status) {
      if (!VALID_STATUSES.includes(status)) {
        return NextResponse.json({ 
          error: 'Invalid status',
          code: 'INVALID_STATUS' 
        }, { status: 400 });
      }
      conditions.push(eq(goals.status, status));
    }

    const results = await (conditions.length > 0 
      ? db.select().from(goals).where(and(...conditions)).orderBy(desc(goals.createdAt)).limit(limit).offset(offset)
      : db.select().from(goals).orderBy(desc(goals.createdAt)).limit(limit).offset(offset));

    return NextResponse.json(results, { status: 200 });

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error')
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const body = await request.json();

    const { userId, goalName, goalType, targetAmount, targetDate, currentAmount, monthlySip, status } = body;

    // Validate required fields
    if (!userId) {
      return NextResponse.json({ 
        error: 'userId is required',
        code: 'MISSING_USER_ID' 
      }, { status: 400 });
    }

    if (!goalName || typeof goalName !== 'string' || goalName.trim() === '') {
      return NextResponse.json({ 
        error: 'Goal name is required',
        code: 'MISSING_GOAL_NAME' 
      }, { status: 400 });
    }

    if (!goalType) {
      return NextResponse.json({ 
        error: 'Goal type is required',
        code: 'MISSING_GOAL_TYPE' 
      }, { status: 400 });
    }

    if (!VALID_GOAL_TYPES.includes(goalType)) {
      return NextResponse.json({ 
        error: `Invalid goal type. Must be one of: ${VALID_GOAL_TYPES.join(', ')}`,
        code: 'INVALID_GOAL_TYPE' 
      }, { status: 400 });
    }

    if (targetAmount === undefined || targetAmount === null || isNaN(parseFloat(targetAmount))) {
      return NextResponse.json({ 
        error: 'Valid target amount is required',
        code: 'INVALID_TARGET_AMOUNT' 
      }, { status: 400 });
    }

    if (parseFloat(targetAmount) <= 0) {
      return NextResponse.json({ 
        error: 'Target amount must be greater than 0',
        code: 'INVALID_TARGET_AMOUNT' 
      }, { status: 400 });
    }

    if (!targetDate) {
      return NextResponse.json({ 
        error: 'Target date is required',
        code: 'MISSING_TARGET_DATE' 
      }, { status: 400 });
    }

    const targetDateObj = new Date(targetDate);
    if (isNaN(targetDateObj.getTime())) {
      return NextResponse.json({ 
        error: 'Invalid target date format. Must be ISO date string',
        code: 'INVALID_TARGET_DATE' 
      }, { status: 400 });
    }

    if (status && !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ 
        error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`,
        code: 'INVALID_STATUS' 
      }, { status: 400 });
    }

    if (currentAmount !== undefined && (isNaN(parseFloat(currentAmount)) || parseFloat(currentAmount) < 0)) {
      return NextResponse.json({ 
        error: 'Current amount must be a non-negative number',
        code: 'INVALID_CURRENT_AMOUNT' 
      }, { status: 400 });
    }

    if (monthlySip !== undefined && (isNaN(parseFloat(monthlySip)) || parseFloat(monthlySip) < 0)) {
      return NextResponse.json({ 
        error: 'Monthly SIP must be a non-negative number',
        code: 'INVALID_MONTHLY_SIP' 
      }, { status: 400 });
    }

    const now = new Date().toISOString();

    const newGoal = await db.insert(goals).values({
      userId: parseInt(userId),
      goalName: goalName.trim(),
      goalType,
      targetAmount: parseFloat(targetAmount),
      currentAmount: currentAmount !== undefined ? parseFloat(currentAmount) : 0,
      monthlySip: monthlySip !== undefined ? parseFloat(monthlySip) : 0,
      targetDate,
      status: status || 'active',
      createdAt: now,
      updatedAt: now
    }).returning();

    return NextResponse.json(newGoal[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error')
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: 'Valid ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    const body = await request.json();

    // Check if goal exists
    const existingGoal = await db.select()
      .from(goals)
      .where(eq(goals.id, parseInt(id)))
      .limit(1);

    if (existingGoal.length === 0) {
      return NextResponse.json({ 
        error: 'Goal not found',
        code: 'GOAL_NOT_FOUND' 
      }, { status: 404 });
    }

    const { goalName, goalType, targetAmount, currentAmount, monthlySip, targetDate, status } = body;

    const updates: any = {};

    if (goalName !== undefined) {
      if (typeof goalName !== 'string' || goalName.trim() === '') {
        return NextResponse.json({ 
          error: 'Goal name cannot be empty',
          code: 'INVALID_GOAL_NAME' 
        }, { status: 400 });
      }
      updates.goalName = goalName.trim();
    }

    if (goalType !== undefined) {
      if (!VALID_GOAL_TYPES.includes(goalType)) {
        return NextResponse.json({ 
          error: `Invalid goal type. Must be one of: ${VALID_GOAL_TYPES.join(', ')}`,
          code: 'INVALID_GOAL_TYPE' 
        }, { status: 400 });
      }
      updates.goalType = goalType;
    }

    if (targetAmount !== undefined) {
      if (isNaN(parseFloat(targetAmount)) || parseFloat(targetAmount) <= 0) {
        return NextResponse.json({ 
          error: 'Target amount must be greater than 0',
          code: 'INVALID_TARGET_AMOUNT' 
        }, { status: 400 });
      }
      updates.targetAmount = parseFloat(targetAmount);
    }

    if (currentAmount !== undefined) {
      if (isNaN(parseFloat(currentAmount)) || parseFloat(currentAmount) < 0) {
        return NextResponse.json({ 
          error: 'Current amount must be a non-negative number',
          code: 'INVALID_CURRENT_AMOUNT' 
        }, { status: 400 });
      }
      updates.currentAmount = parseFloat(currentAmount);
    }

    if (monthlySip !== undefined) {
      if (isNaN(parseFloat(monthlySip)) || parseFloat(monthlySip) < 0) {
        return NextResponse.json({ 
          error: 'Monthly SIP must be a non-negative number',
          code: 'INVALID_MONTHLY_SIP' 
        }, { status: 400 });
      }
      updates.monthlySip = parseFloat(monthlySip);
    }

    if (targetDate !== undefined) {
      const targetDateObj = new Date(targetDate);
      if (isNaN(targetDateObj.getTime())) {
        return NextResponse.json({ 
          error: 'Invalid target date format. Must be ISO date string',
          code: 'INVALID_TARGET_DATE' 
        }, { status: 400 });
      }
      updates.targetDate = targetDate;
    }

    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return NextResponse.json({ 
          error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`,
          code: 'INVALID_STATUS' 
        }, { status: 400 });
      }
      updates.status = status;
    }

    updates.updatedAt = new Date().toISOString();

    const updatedGoal = await db.update(goals)
      .set(updates)
      .where(eq(goals.id, parseInt(id)))
      .returning();

    if (updatedGoal.length === 0) {
      return NextResponse.json({ 
        error: 'Goal not found',
        code: 'GOAL_NOT_FOUND' 
      }, { status: 404 });
    }

    return NextResponse.json(updatedGoal[0], { status: 200 });

  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error')
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: 'Valid ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    // Check if goal exists
    const existingGoal = await db.select()
      .from(goals)
      .where(eq(goals.id, parseInt(id)))
      .limit(1);

    if (existingGoal.length === 0) {
      return NextResponse.json({ 
        error: 'Goal not found',
        code: 'GOAL_NOT_FOUND' 
      }, { status: 404 });
    }

    const deleted = await db.delete(goals)
      .where(eq(goals.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ 
        error: 'Goal not found',
        code: 'GOAL_NOT_FOUND' 
      }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Goal deleted successfully',
      goal: deleted[0]
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error')
    }, { status: 500 });
  }
}
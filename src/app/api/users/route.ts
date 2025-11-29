import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq, like, or } from 'drizzle-orm';

const VALID_RISK_TOLERANCE = ['low', 'medium', 'high'];
const VALID_INVESTMENT_EXPERIENCE = ['beginner', 'intermediate', 'advanced'];

function validateToken(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const token = authHeader.substring(7);
  return !!token && token.length > 0;
}

export async function GET(request: NextRequest) {
  if (!validateToken(request)) {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'UNAUTHORIZED' 
    }, { status: 401 });
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (id) {
      if (isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: 'Valid ID is required',
          code: 'INVALID_ID' 
        }, { status: 400 });
      }

      const user = await db.select()
        .from(users)
        .where(eq(users.id, parseInt(id)))
        .limit(1);

      if (user.length === 0) {
        return NextResponse.json({ 
          error: 'User not found',
          code: 'USER_NOT_FOUND' 
        }, { status: 404 });
      }

      return NextResponse.json(user[0], { status: 200 });
    }

    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');
    const search = searchParams.get('search');

    let query = db.select().from(users);

    if (search) {
      query = query.where(
        or(
          like(users.name, `%${search}%`),
          like(users.email, `%${search}%`)
        )
      );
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

export async function POST(request: NextRequest) {
  if (!validateToken(request)) {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'UNAUTHORIZED' 
    }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { email, name, phone, riskTolerance, investmentExperience } = body;

    if (!email || !name) {
      return NextResponse.json({ 
        error: 'Email and name are required',
        code: 'MISSING_REQUIRED_FIELDS' 
      }, { status: 400 });
    }

    if (typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ 
        error: 'Valid email address is required',
        code: 'INVALID_EMAIL' 
      }, { status: 400 });
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json({ 
        error: 'Name cannot be empty',
        code: 'INVALID_NAME' 
      }, { status: 400 });
    }

    const finalRiskTolerance = riskTolerance || 'medium';
    if (!VALID_RISK_TOLERANCE.includes(finalRiskTolerance)) {
      return NextResponse.json({ 
        error: `Risk tolerance must be one of: ${VALID_RISK_TOLERANCE.join(', ')}`,
        code: 'INVALID_RISK_TOLERANCE' 
      }, { status: 400 });
    }

    const finalInvestmentExperience = investmentExperience || 'beginner';
    if (!VALID_INVESTMENT_EXPERIENCE.includes(finalInvestmentExperience)) {
      return NextResponse.json({ 
        error: `Investment experience must be one of: ${VALID_INVESTMENT_EXPERIENCE.join(', ')}`,
        code: 'INVALID_INVESTMENT_EXPERIENCE' 
      }, { status: 400 });
    }

    const existingUser = await db.select()
      .from(users)
      .where(eq(users.email, email.toLowerCase().trim()))
      .limit(1);

    if (existingUser.length > 0) {
      return NextResponse.json({ 
        error: 'Email already exists',
        code: 'DUPLICATE_EMAIL' 
      }, { status: 400 });
    }

    const now = new Date().toISOString();
    const newUser = await db.insert(users)
      .values({
        email: email.toLowerCase().trim(),
        name: name.trim(),
        phone: phone ? phone.trim() : null,
        riskTolerance: finalRiskTolerance,
        investmentExperience: finalInvestmentExperience,
        createdAt: now,
        updatedAt: now
      })
      .returning();

    return NextResponse.json(newUser[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!validateToken(request)) {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'UNAUTHORIZED' 
    }, { status: 401 });
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: 'Valid ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    const existingUser = await db.select()
      .from(users)
      .where(eq(users.id, parseInt(id)))
      .limit(1);

    if (existingUser.length === 0) {
      return NextResponse.json({ 
        error: 'User not found',
        code: 'USER_NOT_FOUND' 
      }, { status: 404 });
    }

    const body = await request.json();
    const { name, phone, email, riskTolerance, investmentExperience } = body;

    const updates: Record<string, any> = {
      updatedAt: new Date().toISOString()
    };

    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length === 0) {
        return NextResponse.json({ 
          error: 'Name cannot be empty',
          code: 'INVALID_NAME' 
        }, { status: 400 });
      }
      updates.name = name.trim();
    }

    if (phone !== undefined) {
      updates.phone = phone ? phone.trim() : null;
    }

    if (email !== undefined) {
      if (typeof email !== 'string' || !email.includes('@')) {
        return NextResponse.json({ 
          error: 'Valid email address is required',
          code: 'INVALID_EMAIL' 
        }, { status: 400 });
      }

      const emailToCheck = email.toLowerCase().trim();
      if (emailToCheck !== existingUser[0].email) {
        const duplicateEmail = await db.select()
          .from(users)
          .where(eq(users.email, emailToCheck))
          .limit(1);

        if (duplicateEmail.length > 0) {
          return NextResponse.json({ 
            error: 'Email already exists',
            code: 'DUPLICATE_EMAIL' 
          }, { status: 400 });
        }
      }

      updates.email = emailToCheck;
    }

    if (riskTolerance !== undefined) {
      if (!VALID_RISK_TOLERANCE.includes(riskTolerance)) {
        return NextResponse.json({ 
          error: `Risk tolerance must be one of: ${VALID_RISK_TOLERANCE.join(', ')}`,
          code: 'INVALID_RISK_TOLERANCE' 
        }, { status: 400 });
      }
      updates.riskTolerance = riskTolerance;
    }

    if (investmentExperience !== undefined) {
      if (!VALID_INVESTMENT_EXPERIENCE.includes(investmentExperience)) {
        return NextResponse.json({ 
          error: `Investment experience must be one of: ${VALID_INVESTMENT_EXPERIENCE.join(', ')}`,
          code: 'INVALID_INVESTMENT_EXPERIENCE' 
        }, { status: 400 });
      }
      updates.investmentExperience = investmentExperience;
    }

    const updated = await db.update(users)
      .set(updates)
      .where(eq(users.id, parseInt(id)))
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
  if (!validateToken(request)) {
    return NextResponse.json({ 
      error: 'Authentication required',
      code: 'UNAUTHORIZED' 
    }, { status: 401 });
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: 'Valid ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    const existingUser = await db.select()
      .from(users)
      .where(eq(users.id, parseInt(id)))
      .limit(1);

    if (existingUser.length === 0) {
      return NextResponse.json({ 
        error: 'User not found',
        code: 'USER_NOT_FOUND' 
      }, { status: 404 });
    }

    const deleted = await db.delete(users)
      .where(eq(users.id, parseInt(id)))
      .returning();

    return NextResponse.json({ 
      message: 'User deleted successfully',
      user: deleted[0] 
    }, { status: 200 });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { marketIndices } from '@/db/schema';
import { eq, asc } from 'drizzle-orm';

// Bearer token validation middleware
function validateBearerToken(request: NextRequest): NextResponse | null {
  const authHeader = request.headers.get('Authorization');
  
  if (!authHeader) {
    return NextResponse.json(
      { error: 'Authorization header is required', code: 'MISSING_AUTH_HEADER' },
      { status: 401 }
    );
  }

  const token = authHeader.replace('Bearer ', '');
  
  if (!token || token === authHeader) {
    return NextResponse.json(
      { error: 'Invalid authorization format. Use: Bearer <token>', code: 'INVALID_AUTH_FORMAT' },
      { status: 401 }
    );
  }

  // Validate token exists and is not empty
  if (token.trim().length === 0) {
    return NextResponse.json(
      { error: 'Invalid or missing bearer token', code: 'INVALID_TOKEN' },
      { status: 401 }
    );
  }

  return null;
}

export async function GET(request: NextRequest) {
  try {
    // Validate bearer token
    const authError = validateBearerToken(request);
    if (authError) return authError;

    const { searchParams } = new URL(request.url);
    const indexName = searchParams.get('name');

    // Get specific index by name
    if (indexName) {
      const index = await db.select()
        .from(marketIndices)
        .where(eq(marketIndices.indexName, indexName))
        .limit(1);

      if (index.length === 0) {
        return NextResponse.json(
          { error: 'Market index not found', code: 'INDEX_NOT_FOUND' },
          { status: 404 }
        );
      }

      return NextResponse.json(index[0], { status: 200 });
    }

    // Get all market indices ordered by indexName
    const indices = await db.select()
      .from(marketIndices)
      .orderBy(asc(marketIndices.indexName));

    return NextResponse.json(indices, { status: 200 });

  } catch (error: any) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error.message },
      { status: 500 }
    );
  }
}
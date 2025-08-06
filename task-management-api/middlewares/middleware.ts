import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export function getUserIdFromToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'Key_word') as any;
    return decoded.userId;
  } catch (err) {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const userId = getUserIdFromToken(request);
  if (!userId) {
    return new NextResponse(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/api/tasks/:path*', '/api/categories/:path*'],
};
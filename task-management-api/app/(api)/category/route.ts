import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from 'next/server';
import { createCategorySchema } from '@/middlewares/validation';
import { getUserIdFromToken } from '@/middlewares/middleware';

export async function GET() {
  try {
    const categories = await prisma.taskCategory.findMany({
      orderBy: { category: 'asc' }
    });
    return NextResponse.json({ categories });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = getUserIdFromToken(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = createCategorySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ error: 'Validation failed', details: validation.error.issues }, { status: 400 });
    }

    const category = await prisma.taskCategory.create({
      data: {
        category: validation.data.category
      }
    });

    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}

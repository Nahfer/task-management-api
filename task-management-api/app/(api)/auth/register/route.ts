import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { registerSchema } from '@/middlewares/validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ error: 'Validation failed', details: validation.error.issues }, { status: 400 });
    }

    const { email, name, password } = validation.data;

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        isActive: true
      },
      select: {
        uid: true,
        email: true,
        name: true,
        isActive: true
      }
    });

    return NextResponse.json({ message: 'User registered successfully', user: newUser }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ error: 'Error registering user' }, { status: 500 });
  }
}


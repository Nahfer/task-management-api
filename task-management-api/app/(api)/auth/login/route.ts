import { NextRequest, NextResponse } from 'next/server';
import prisma from "@/lib/prisma";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { loginSchema } from '@/middlewares/validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = loginSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json({ error: 'Validation failed', details: validation.error.issues }, { status: 400 });
    }

    const { email, password } = validation.data;

    const user = await prisma.user.findUnique({
      where: { email }
    });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return NextResponse.json({ error: 'Password is incorrect' }, { status: 401 });
    }

    const token = jwt.sign(
      { userId: user.uid, email: user.email },
      process.env.JWT_SECRET || 'Key_word',
      { expiresIn: '1h' }
    );

    return NextResponse.json({
      message: 'Login successful',
      token,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Could not login user' }, { status: 500 });
  }
}
import { z } from 'zod';
import bcrypt from 'bcrypt';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/prisma/client';

const schema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const validation = schema.safeParse(body);
  if (!validation.success) return NextResponse.json(validation.error, { status: 400 });

  const user = await prisma.user.findUnique({
    where: { email: body.email },
  });

  if (user) return NextResponse.json({ error: 'User already exist.' }, { status: 400 });

  const hashedPassword = await bcrypt.hash(body.password, 10);

  const newUser = await prisma.user.create({
    data: {
      email: body.email,
      hashedPassword,
    },
  });
  console.log({ newUser });

  return NextResponse.json({ email: newUser.email });
}

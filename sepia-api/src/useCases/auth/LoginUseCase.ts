import { z } from 'zod';
import { prisma } from '../../config/prisma';
import jwt from 'jsonwebtoken';
import type { StringValue } from 'ms';

const authSchema = z.object({
  username: z.string().min(1, 'El username es requerido'),
});

const JWT_SECRET: string = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN || '7d';

export class LoginUseCase {
  async execute(data: z.infer<typeof authSchema>) {
    const validatedData = authSchema.parse(data);

    // Find or create user
    const user = await prisma.user.upsert({
      where: {
        username: validatedData.username,
      },
      update: {},
      create: {
        username: validatedData.username,
      },
    });

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        username: user.username 
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN as StringValue }
    );

    return {
      user: {
        id: user.id,
        username: user.username,
      },
      token,
    };
  }
}


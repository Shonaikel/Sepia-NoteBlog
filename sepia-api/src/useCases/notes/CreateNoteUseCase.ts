import { z } from 'zod';
import { prisma } from '../../config/prisma';

const createNoteSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
});

export class CreateNoteUseCase {
  async execute(data: z.infer<typeof createNoteSchema>, userId: string) {
    const validatedData = createNoteSchema.parse(data);

    const note = await prisma.note.create({
      data: {
        title: validatedData.title || '',
        content: validatedData.content || '',
        userId,
      },
      select: {
        id: true,
        title: true,
        content: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return note;
  }
}


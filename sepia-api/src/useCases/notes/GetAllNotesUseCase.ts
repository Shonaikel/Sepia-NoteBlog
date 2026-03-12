import { prisma } from '../../config/prisma';

export class GetAllNotesUseCase {
  async execute(userId: string) {
    const notes = await prisma.note.findMany({
      where: {
        userId,
      },
      orderBy: {
        updatedAt: 'desc',
      },
      select: {
        id: true,
        title: true,
        content: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      notes,
      total: notes.length,
    };
  }
}


import { prisma } from '../../config/prisma';

export class GetNoteByIdUseCase {
  async execute(noteId: string, userId: string) {
    const note = await prisma.note.findUnique({
      where: {
        id: noteId,
      },
      select: {
        id: true,
        title: true,
        content: true,
        userId: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!note) {
      throw new Error('NOT_FOUND');
    }

    if (note.userId !== userId) {
      throw new Error('FORBIDDEN');
    }

    // Remover userId del resultado
    const { userId: _, ...noteWithoutUserId } = note;
    return noteWithoutUserId;
  }
}


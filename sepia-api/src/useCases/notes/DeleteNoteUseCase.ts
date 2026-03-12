import { prisma } from '../../config/prisma';

export class DeleteNoteUseCase {
  async execute(noteId: string, userId: string) {
    // Verificar que la nota existe
    const note = await prisma.note.findUnique({
      where: {
        id: noteId,
      },
    });

    if (!note) {
      throw new Error('NOT_FOUND');
    }

    // Verificar que la nota pertenece al usuario
    if (note.userId !== userId) {
      throw new Error('FORBIDDEN');
    }

    await prisma.note.delete({
      where: {
        id: noteId,
      },
    });
  }
}


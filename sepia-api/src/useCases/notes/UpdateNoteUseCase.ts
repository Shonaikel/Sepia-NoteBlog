import { z } from 'zod';
import { prisma } from '../../config/prisma';

const updateNoteSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
}).refine(data => data.title !== undefined || data.content !== undefined, {
  message: 'Al menos uno de los campos (title, content) debe estar presente',
});

export class UpdateNoteUseCase {
  async execute(noteId: string, data: z.infer<typeof updateNoteSchema>, userId: string) {
    const validatedData = updateNoteSchema.parse(data);

    // Verificar que la nota existe
    const existingNote = await prisma.note.findUnique({
      where: {
        id: noteId,
      },
    });

    if (!existingNote) {
      throw new Error('NOT_FOUND');
    }

    // Verificar que la nota pertenece al usuario
    if (existingNote.userId !== userId) {
      throw new Error('FORBIDDEN');
    }

    const updateData: { title?: string; content?: string } = {};
    if (validatedData.title !== undefined) {
      updateData.title = validatedData.title;
    }
    if (validatedData.content !== undefined) {
      updateData.content = validatedData.content;
    }

    const note = await prisma.note.update({
      where: {
        id: noteId,
      },
      data: updateData,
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


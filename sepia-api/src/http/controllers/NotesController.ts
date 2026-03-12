import { Request, Response } from 'express';
import { GetAllNotesUseCase } from '../../useCases/notes/GetAllNotesUseCase';
import { GetNoteByIdUseCase } from '../../useCases/notes/GetNoteByIdUseCase';
import { CreateNoteUseCase } from '../../useCases/notes/CreateNoteUseCase';
import { UpdateNoteUseCase } from '../../useCases/notes/UpdateNoteUseCase';
import { DeleteNoteUseCase } from '../../useCases/notes/DeleteNoteUseCase';

export class NotesController {
  async getAllNotes(req: Request, res: Response) {
    try {
      if (!req.user?.userId) {
        return res.status(401).json({ message: 'No autorizado' });
      }

      const getAllNotesUseCase = new GetAllNotesUseCase();
      const result = await getAllNotesUseCase.execute(req.user.userId);
      res.status(200).json(result);
    } catch (error: any) {
      res.status(500).json({ message: 'Error al obtener las notas' });
    }
  }

  async getNoteById(req: Request, res: Response) {
    try {
      if (!req.user?.userId) {
        return res.status(401).json({ message: 'No autorizado' });
      }

      const { id } = req.params;
      const getNoteByIdUseCase = new GetNoteByIdUseCase();
      const note = await getNoteByIdUseCase.execute(id, req.user.userId);
      res.status(200).json(note);
    } catch (error: any) {
      if (error.message === 'NOT_FOUND') {
        return res.status(404).json({ message: 'Nota no encontrada' });
      }
      if (error.message === 'FORBIDDEN') {
        return res.status(403).json({ message: 'No tienes permiso para acceder a esta nota' });
      }
      res.status(500).json({ message: 'Error al obtener la nota' });
    }
  }

  async createNote(req: Request, res: Response) {
    try {
      if (!req.user?.userId) {
        return res.status(401).json({ message: 'No autorizado' });
      }

      const createNoteUseCase = new CreateNoteUseCase();
      const note = await createNoteUseCase.execute(req.body, req.user.userId);
      res.status(201).json(note);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: 'Datos inválidos' });
      }
      res.status(500).json({ message: 'Error al crear la nota' });
    }
  }

  async updateNote(req: Request, res: Response) {
    try {
      if (!req.user?.userId) {
        return res.status(401).json({ message: 'No autorizado' });
      }

      const { id } = req.params;
      const updateNoteUseCase = new UpdateNoteUseCase();
      const note = await updateNoteUseCase.execute(id, req.body, req.user.userId);
      res.status(200).json(note);
    } catch (error: any) {
      if (error.message === 'NOT_FOUND') {
        return res.status(404).json({ message: 'Nota no encontrada' });
      }
      if (error.message === 'FORBIDDEN') {
        return res.status(403).json({ message: 'No tienes permiso para modificar esta nota' });
      }
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: 'Datos inválidos' });
      }
      res.status(500).json({ message: 'Error al actualizar la nota' });
    }
  }

  async deleteNote(req: Request, res: Response) {
    try {
      if (!req.user?.userId) {
        return res.status(401).json({ message: 'No autorizado' });
      }

      const { id } = req.params;
      const deleteNoteUseCase = new DeleteNoteUseCase();
      await deleteNoteUseCase.execute(id, req.user.userId);
      res.status(204).send();
    } catch (error: any) {
      if (error.message === 'NOT_FOUND') {
        return res.status(404).json({ message: 'Nota no encontrada' });
      }
      if (error.message === 'FORBIDDEN') {
        return res.status(403).json({ message: 'No tienes permiso para eliminar esta nota' });
      }
      res.status(500).json({ message: 'Error al eliminar la nota' });
    }
  }
}


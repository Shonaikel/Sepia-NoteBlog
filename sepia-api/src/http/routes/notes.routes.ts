import { Router } from 'express';
import { NotesController } from '../controllers/NotesController';
import { validateRequest } from '../middlewares/validateRequest';
import { authenticate } from '../middlewares/authenticate';
import { z } from 'zod';

const notesRoutes = Router();
const notesController = new NotesController();

const createNoteSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    content: z.string().optional(),
  }),
});

const updateNoteSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    content: z.string().optional(),
  }).refine(data => data.title !== undefined || data.content !== undefined, {
    message: 'Al menos uno de los campos (title, content) debe estar presente',
  }),
});

const noteIdSchema = z.object({
  params: z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
  }),
});

// Todas las rutas requieren autenticación
notesRoutes.use(authenticate);

// GET /notes - Obtener todas las notas
notesRoutes.get('/', notesController.getAllNotes);

// GET /notes/:id - Obtener una nota por ID
notesRoutes.get('/:id', validateRequest(noteIdSchema), notesController.getNoteById);

// POST /notes - Crear una nueva nota
notesRoutes.post('/', validateRequest(createNoteSchema), notesController.createNote);

// PUT /notes/:id - Actualizar una nota
notesRoutes.put('/:id', validateRequest(z.object({
  params: noteIdSchema.shape.params,
  body: updateNoteSchema.shape.body,
})), notesController.updateNote);

// DELETE /notes/:id - Eliminar una nota
notesRoutes.delete('/:id', validateRequest(noteIdSchema), notesController.deleteNote);

export { notesRoutes };


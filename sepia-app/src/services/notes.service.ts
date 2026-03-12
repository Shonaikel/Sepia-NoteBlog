import { environment } from "../environment"
import { authService } from "./auth.service"
import type { Note } from "../types/note.types"

export interface CreateNoteRequest {
  title: string
  content: string
}

export interface UpdateNoteRequest {
  title?: string
  content?: string
}

export interface NoteResponse {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface NotesListResponse {
  notes: NoteResponse[]
  total: number
}

export interface NotesError {
  message: string
  status?: number
}

class NotesService {
  private getAuthHeaders(): HeadersInit {
    const token = authService.getToken()
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    }
  }

  /**
   * Obtiene todas las notas del usuario autenticado
   */
  async getAllNotes(): Promise<Note[]> {
    try {
      const response = await fetch(`${environment.apiUrl}/notes`, {
        method: 'GET',
        headers: this.getAuthHeaders(),
      })

      const data = await response.json()

      if (!response.ok) {
        throw {
          message: (data as any).message || 'Error al obtener las notas',
          status: response.status,
        } as NotesError
      }

      const notesData = data as NotesListResponse

      // Convertir las fechas de string a Date
      return notesData.notes.map(note => ({
        id: note.id,
        title: note.title,
        content: note.content,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt)
      }))
    } catch (error) {
      if (error && typeof error === 'object' && 'message' in error) {
        throw error as NotesError
      }
      throw {
        message: 'Error de conexión. Por favor, verifica que el servidor esté ejecutándose.',
        status: 0,
      } as NotesError
    }
  }

  /**
   * Obtiene una nota por su ID
   */
  async getNoteById(id: string): Promise<Note> {
    try {
      const response = await fetch(`${environment.apiUrl}/notes/${id}`, {
        method: 'GET',
        headers: this.getAuthHeaders(),
      })

      const data = await response.json()

      if (!response.ok) {
        throw {
          message: (data as any).message || 'Error al obtener la nota',
          status: response.status,
        } as NotesError
      }

      const noteData = data as NoteResponse

      return {
        id: noteData.id,
        title: noteData.title,
        content: noteData.content,
        createdAt: new Date(noteData.createdAt),
        updatedAt: new Date(noteData.updatedAt)
      }
    } catch (error) {
      if (error && typeof error === 'object' && 'message' in error) {
        throw error as NotesError
      }
      throw {
        message: 'Error de conexión. Por favor, verifica que el servidor esté ejecutándose.',
        status: 0,
      } as NotesError
    }
  }

  /**
   * Crea una nueva nota
   */
  async createNote(noteData: CreateNoteRequest): Promise<Note> {
    try {
      const response = await fetch(`${environment.apiUrl}/notes`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(noteData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw {
          message: (data as any).message || 'Error al crear la nota',
          status: response.status,
        } as NotesError
      }

      const noteResponse = data as NoteResponse

      return {
        id: noteResponse.id,
        title: noteResponse.title,
        content: noteResponse.content,
        createdAt: new Date(noteResponse.createdAt),
        updatedAt: new Date(noteResponse.updatedAt)
      }
    } catch (error) {
      if (error && typeof error === 'object' && 'message' in error) {
        throw error as NotesError
      }
      throw {
        message: 'Error de conexión. Por favor, verifica que el servidor esté ejecutándose.',
        status: 0,
      } as NotesError
    }
  }

  /**
   * Actualiza una nota existente
   */
  async updateNote(id: string, noteData: UpdateNoteRequest): Promise<Note> {
    try {
      const response = await fetch(`${environment.apiUrl}/notes/${id}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(noteData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw {
          message: (data as any).message || 'Error al actualizar la nota',
          status: response.status,
        } as NotesError
      }

      const noteResponse = data as NoteResponse

      return {
        id: noteResponse.id,
        title: noteResponse.title,
        content: noteResponse.content,
        createdAt: new Date(noteResponse.createdAt),
        updatedAt: new Date(noteResponse.updatedAt)
      }
    } catch (error) {
      if (error && typeof error === 'object' && 'message' in error) {
        throw error as NotesError
      }
      throw {
        message: 'Error de conexión. Por favor, verifica que el servidor esté ejecutándose.',
        status: 0,
      } as NotesError
    }
  }

  /**
   * Elimina una nota
   */
  async deleteNote(id: string): Promise<void> {
    try {
      const response = await fetch(`${environment.apiUrl}/notes/${id}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      })

      if (!response.ok) {
        const data = await response.json()
        throw {
          message: data.message || 'Error al eliminar la nota',
          status: response.status,
        } as NotesError
      }
    } catch (error) {
      if (error && typeof error === 'object' && 'message' in error) {
        throw error as NotesError
      }
      throw {
        message: 'Error de conexión. Por favor, verifica que el servidor esté ejecutándose.',
        status: 0,
      } as NotesError
    }
  }
}

export const notesService = new NotesService()


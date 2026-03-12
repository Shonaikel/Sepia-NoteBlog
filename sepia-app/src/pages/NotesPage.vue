<template>
  <div class="h-screen flex flex-col bg-white">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 px-6 py-4">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold text-gray-800">Notepad</h1>
        <div class="flex items-center gap-4">
          <span class="text-sm text-gray-600">
            {{ user?.username || 'Usuario' }}
          </span>
          <Button
            variant="outline"
            @click="handleLogout"
          >
            Cerrar sesión
          </Button>
        </div>
      </div>
    </header>
    
    <!-- Loading State -->
    <div v-if="loading" class="flex-1 flex items-center justify-center">
      <div class="text-center">
        <svg class="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="text-gray-600">Cargando notas...</p>
      </div>
    </div>
    
    <!-- Error State -->
    <div v-else-if="error" class="flex-1 flex items-center justify-center">
      <div class="text-center max-w-md mx-auto px-4">
        <div class="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
          <p class="font-semibold mb-2">Error al cargar las notas</p>
          <p class="text-sm">{{ error }}</p>
          <Button
            variant="primary"
            @click="loadNotes"
            class="mt-4"
          >
            Reintentar
          </Button>
        </div>
      </div>
    </div>
    
    <!-- Main Content -->
    <div v-else class="flex-1 flex overflow-hidden">
      <!-- Editor Area -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <NoteEditor
          :note="selectedNote"
          @update-note="handleUpdateNote"
          @delete-note="handleDeleteNote"
        />
      </div>
      
      <!-- Sidebar -->
      <div class="w-80 flex-shrink-0">
        <NotesSidebar
          :notes="notes"
          :selected-note-id="selectedNoteId"
          @create-note="handleCreateNote"
          @select-note="handleSelectNote"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import NotesSidebar from '../components/organisms/NotesSidebar.vue'
import NoteEditor from '../components/organisms/NoteEditor.vue'
import Button from '../components/atoms/Button.vue'
import { authService } from '../services/auth.service'
import { notesService } from '../services/notes.service'
import type { Note } from '../types/note.types'

const router = useRouter()

const notes = ref<Note[]>([])
const selectedNoteId = ref<string | null>(null)
const user = ref(authService.getUser())
const loading = ref(false)
const error = ref<string | null>(null)
const updatingNoteId = ref<string | null>(null)

const selectedNote = computed(() => {
  if (!selectedNoteId.value) return null
  return notes.value.find(n => n.id === selectedNoteId.value) || null
})

// Throttle para actualizaciones
let throttleTimeout: ReturnType<typeof setTimeout> | null = null
let lastUpdateTime = 0
const THROTTLE_DELAY = 1000 * 3// ms
const pendingUpdates = new Map<string, { title: string; content: string; timestamp: number }>()
const inFlightRequests = new Map<string, Promise<Note>>()

const loadNotes = async () => {
  loading.value = true
  error.value = null
  
  try {
    const loadedNotes = await notesService.getAllNotes()
    notes.value = loadedNotes
    
    // Seleccionar la primera nota si hay notas disponibles y no hay una seleccionada
    if (notes.value.length > 0 && !selectedNoteId.value) {
      selectedNoteId.value = notes.value[0].id
    }
  } catch (err: any) {
    error.value = err.message || 'Error al cargar las notas'
    console.error('Error al cargar notas:', err)
  } finally {
    loading.value = false
  }
}

const handleCreateNote = async () => {
  try {
    updatingNoteId.value = 'creating'
    const newNote = await notesService.createNote({
      title: '',
      content: ''
    })
    
    notes.value.unshift(newNote)
    selectedNoteId.value = newNote.id
  } catch (err: any) {
    alert(err.message || 'Error al crear la nota')
    console.error('Error al crear nota:', err)
  } finally {
    updatingNoteId.value = null
  }
}

const handleSelectNote = (noteId: string) => {
  selectedNoteId.value = noteId
}

const sendUpdateToServer = async (noteId: string, title: string, content: string) => {
  // Si ya hay una petición en vuelo para esta nota, esperarla
  if (inFlightRequests.has(noteId)) {
    try {
      await inFlightRequests.get(noteId)
    } catch (e) {
      // Ignorar errores de la petición anterior
    }
  }

  const updatePromise = (async () => {
    try {
      updatingNoteId.value = noteId
      const savedNote = await notesService.updateNote(noteId, { title, content })
      
      // Obtener el estado actual de la nota en el cliente
      const currentNote = notes.value.find(n => n.id === noteId)
      
      if (currentNote) {
        // Comparar el contenido actual del usuario con lo que enviamos al servidor
        // Si el usuario ha seguido escribiendo, el contenido actual será diferente
        const userHasContinuedTyping = 
          currentNote.title !== title || 
          currentNote.content !== content
        
        // Solo actualizar con la respuesta del servidor si:
        // 1. El usuario NO ha seguido escribiendo (el contenido coincide con lo que enviamos)
        // Esto significa que podemos actualizar de forma segura con la respuesta del servidor
        if (!userHasContinuedTyping) {
          // Actualizar con la respuesta del servidor (para tener las fechas correctas)
          const noteIndex = notes.value.findIndex(n => n.id === savedNote.id)
          if (noteIndex !== -1) {
            notes.value[noteIndex] = savedNote
            // Ordenar por fecha de actualización (más recientes primero)
            notes.value.sort((a, b) => {
              const dateA = a.updatedAt instanceof Date ? a.updatedAt : new Date(a.updatedAt)
              const dateB = b.updatedAt instanceof Date ? b.updatedAt : new Date(b.updatedAt)
              return dateB.getTime() - dateA.getTime()
            })
          }
        }
        // Si el usuario ha seguido escribiendo, mantenemos su estado local (prioridad al usuario)
      }
      
      return savedNote
    } catch (err: any) {
      console.error('Error al actualizar nota:', err)
      throw err
    } finally {
      updatingNoteId.value = null
      inFlightRequests.delete(noteId)
    }
  })()

  inFlightRequests.set(noteId, updatePromise)
  return updatePromise
}

const handleUpdateNote = (updatedNote: Note) => {
  // Actualizar localmente primero para mejor UX (prioridad al usuario)
  const index = notes.value.findIndex(n => n.id === updatedNote.id)
  if (index !== -1) {
    notes.value[index] = {
      ...updatedNote,
      updatedAt: new Date() // Actualizar timestamp local
    }
    // Ordenar por fecha de actualización (más recientes primero)
    notes.value.sort((a, b) => {
      const dateA = a.updatedAt instanceof Date ? a.updatedAt : new Date(a.updatedAt)
      const dateB = b.updatedAt instanceof Date ? b.updatedAt : new Date(b.updatedAt)
      return dateB.getTime() - dateA.getTime()
    })
  }
  
  // Guardar la actualización pendiente
  pendingUpdates.set(updatedNote.id, {
    title: updatedNote.title,
    content: updatedNote.content,
    timestamp: Date.now()
  })
  
  // Throttle: enviar actualización periódicamente
  const now = Date.now()
  const timeSinceLastUpdate = now - lastUpdateTime
  
  if (timeSinceLastUpdate >= THROTTLE_DELAY) {
    // Enviar inmediatamente si ha pasado suficiente tiempo
    lastUpdateTime = now
    const pending = pendingUpdates.get(updatedNote.id)
    if (pending) {
      pendingUpdates.delete(updatedNote.id)
      sendUpdateToServer(updatedNote.id, pending.title, pending.content).catch(err => {
        console.error('Error en actualización throttled:', err)
      })
    }
  } else {
    // Programar para enviar después del delay restante
    if (throttleTimeout) {
      clearTimeout(throttleTimeout)
    }
    
    throttleTimeout = setTimeout(() => {
      lastUpdateTime = Date.now()
      // Enviar todas las actualizaciones pendientes
      pendingUpdates.forEach((update, noteId) => {
        pendingUpdates.delete(noteId)
        sendUpdateToServer(noteId, update.title, update.content).catch(err => {
          console.error('Error en actualización throttled:', err)
        })
      })
    }, THROTTLE_DELAY - timeSinceLastUpdate)
  }
}

const handleDeleteNote = async (noteId: string) => {
  if (!confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
    return
  }
  
  try {
    updatingNoteId.value = noteId
    await notesService.deleteNote(noteId)
    
    notes.value = notes.value.filter(n => n.id !== noteId)
    
    // Seleccionar otra nota si se eliminó la seleccionada
    if (selectedNoteId.value === noteId) {
      selectedNoteId.value = notes.value.length > 0 ? notes.value[0].id : null
    }
  } catch (err: any) {
    alert(err.message || 'Error al eliminar la nota')
    console.error('Error al eliminar nota:', err)
  } finally {
    updatingNoteId.value = null
  }
}

const handleLogout = () => {
  authService.logout()
  router.push('/login')
}

onMounted(() => {
  loadNotes()
})
</script>


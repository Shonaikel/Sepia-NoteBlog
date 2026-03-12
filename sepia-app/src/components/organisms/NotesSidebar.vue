<template>
  <div class="h-full flex flex-col bg-gray-50 border-r border-gray-200">
    <div class="p-4 border-b border-gray-200">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold text-gray-800">Notas</h2>
        <button
          @click="$emit('create-note')"
          class="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          title="Crear nueva nota"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      <div v-if="notes.length > 0" class="text-sm text-gray-500">
        {{ notes.length }} {{ notes.length === 1 ? 'nota' : 'notas' }}
      </div>
    </div>
    
    <div class="flex-1 overflow-y-auto p-4 space-y-3">
      <NoteCard
        v-for="note in notes"
        :key="note.id"
        :note="note"
        :is-active="selectedNoteId === note.id"
        @click="$emit('select-note', note.id)"
      />
      
      <div v-if="notes.length === 0" class="text-center py-12 text-gray-400">
        <svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-sm">No hay notas aún</p>
        <p class="text-xs mt-1">Crea tu primera nota</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import NoteCard from '../molecules/NoteCard.vue'
import type { Note } from '../../types/note.types'

interface Props {
  notes: Note[]
  selectedNoteId?: string | null
}

withDefaults(defineProps<Props>(), {
  selectedNoteId: null
})

defineEmits<{
  'create-note': []
  'select-note': [noteId: string]
}>()
</script>


<template>
  <div class="h-full flex flex-col">
    <div v-if="note" class="flex-1 flex flex-col">
      <div class="p-6 border-b border-gray-200">
        <Input
          v-model="noteTitle"
          placeholder="Título de la nota..."
          :class="'text-2xl font-bold border-none focus:ring-0 p-0'"
          @update:model-value="updateTitle"
        />
      </div>
      
      <div class="flex-1 p-6 overflow-y-auto">
        <Textarea
          v-model="noteContent"
          placeholder="Escribe tu nota aquí..."
          :rows="20"
          resize
          @update:model-value="updateContent"
        />
      </div>
      
      <div class="p-4 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
        <div class="flex items-center justify-between">
          <span>
            Actualizada: {{ formatDate(note.updatedAt) }}
          </span>
          <Button
            v-if="note.id"
            variant="outline"
            @click="$emit('delete-note', note.id)"
            class="!p-2 text-red-600 border-red-300 hover:bg-red-50"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
    
    <div v-else class="flex-1 flex items-center justify-center text-gray-400">
      <div class="text-center">
        <svg class="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-lg">Selecciona una nota o crea una nueva</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import Input from '../atoms/Input.vue'
import Textarea from '../atoms/Textarea.vue'
import Button from '../atoms/Button.vue'
import type { Note } from '../../types/note.types'

interface Props {
  note: Note | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update-note': [note: Note]
  'delete-note': [noteId: string]
}>()

const noteTitle = ref('')
const noteContent = ref('')

watch(() => props.note, (newNote) => {
  if (newNote) {
    noteTitle.value = newNote.title
    noteContent.value = newNote.content
  } else {
    noteTitle.value = ''
    noteContent.value = ''
  }
}, { immediate: true })

const updateTitle = (title: string) => {
  if (props.note) {
    const updatedNote: Note = {
      ...props.note,
      title,
      updatedAt: new Date()
    }
    emit('update-note', updatedNote)
  }
}

const updateContent = (content: string) => {
  if (props.note) {
    const updatedNote: Note = {
      ...props.note,
      content,
      updatedAt: new Date()
    }
    emit('update-note', updatedNote)
  }
}

const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>


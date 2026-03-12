<template>
  <div
    :class="cardClasses"
    @click="$emit('click')"
  >
    <div class="flex flex-col h-full">
      <h3 class="font-semibold text-gray-800 mb-2 truncate">
        {{ note.title || 'Sin título' }}
      </h3>
      <p class="text-sm text-gray-600 line-clamp-3 flex-grow mb-2">
        {{ note.content || 'Sin contenido' }}
      </p>
      <div class="text-xs text-gray-400 mt-auto">
        {{ formatDate(note.updatedAt) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Note } from '../../types/note.types'

interface Props {
  note: Note
  isActive?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isActive: false
})

defineEmits<{
  click: []
}>()

const cardClasses = computed(() => {
  const baseClasses = 'p-4 rounded-lg cursor-pointer transition-all duration-200 border-2 hover:shadow-md'
  const activeClasses = props.isActive
    ? 'bg-blue-50 border-blue-500 shadow-sm'
    : 'bg-white border-gray-200 hover:border-gray-300'
  
  return `${baseClasses} ${activeClasses}`
})

const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60))
      return minutes <= 1 ? 'Hace un momento' : `Hace ${minutes} minutos`
    }
    return hours === 1 ? 'Hace 1 hora' : `Hace ${hours} horas`
  }
  
  if (days === 1) return 'Ayer'
  if (days < 7) return `Hace ${days} días`
  
  return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
}
</script>


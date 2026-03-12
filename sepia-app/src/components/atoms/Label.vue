<template>
  <label :for="forId" :class="labelClasses">
    <slot />
    <span v-if="required" class="text-red-500 ml-1">*</span>
  </label>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  forId?: string
  required?: boolean
  error?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  error: false
})

const labelClasses = computed(() => {
  const baseClasses = 'block text-sm font-medium mb-1'
  const errorClasses = props.error ? 'text-red-600' : 'text-gray-700'
  
  return `${baseClasses} ${errorClasses}`
})
</script>


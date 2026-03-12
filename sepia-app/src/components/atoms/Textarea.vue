<template>
  <textarea
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :rows="rows"
    :class="textareaClasses"
    @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    @blur="$emit('blur')"
    @focus="$emit('focus')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue: string
  placeholder?: string
  disabled?: boolean
  rows?: number
  error?: boolean
  resize?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  error: false,
  rows: 10,
  resize: true
})

defineEmits<{
  'update:modelValue': [value: string]
  blur: []
  focus: []
}>()

const textareaClasses = computed(() => {
  const baseClasses = 'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors'
  const errorClasses = props.error
    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
    : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
  const disabledClasses = props.disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
  const resizeClasses = props.resize ? 'resize-y' : 'resize-none'
  
  return `${baseClasses} ${errorClasses} ${disabledClasses} ${resizeClasses}`
})
</script>


<template>
  <div class="mb-4">
    <Label
      v-if="label"
      :for-id="inputId"
      :required="required"
      :error="hasError"
    >
      {{ label }}
    </Label>
    <Input
      :id="inputId"
      :model-value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :error="hasError"
      @update:model-value="$emit('update:modelValue', $event)"
      @blur="$emit('blur')"
      @focus="$emit('focus')"
    />
    <p v-if="errorMessage" class="mt-1 text-sm text-red-600">
      {{ errorMessage }}
    </p>
    <p v-if="hint && !errorMessage" class="mt-1 text-sm text-gray-500">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Input from '../atoms/Input.vue'
import Label from '../atoms/Label.vue'

interface Props {
  modelValue: string
  label?: string
  type?: 'text' | 'email' | 'password'
  placeholder?: string
  disabled?: boolean
  required?: boolean
  errorMessage?: string
  hint?: string
  inputId?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false
})

defineEmits<{
  'update:modelValue': [value: string]
  blur: []
  focus: []
}>()

const hasError = computed(() => !!props.errorMessage)
const inputId = computed(() => props.inputId || `input-${Math.random().toString(36).substr(2, 9)}`)
</script>


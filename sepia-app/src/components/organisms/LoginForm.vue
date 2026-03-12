<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <FormField
      v-model="formData.username"
      label="Nombre de usuario"
      type="text"
      placeholder="Ingresa tu nombre de usuario"
      required
      :error-message="errors.username"
      input-id="username"
      @blur="validateField('username')"
    />

    <div v-if="errorMessage" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
      {{ errorMessage }}
    </div>

    <Button
      type="submit"
      variant="primary"
      :loading="loading"
      full-width
    >
      Iniciar sesión
    </Button>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import FormField from '../molecules/FormField.vue'
import Button from '../atoms/Button.vue'
import { authService, type LoginCredentials, type AuthError } from '../../services/auth.service'

const emit = defineEmits<{
  success: [data: any]
  error: [error: AuthError]
}>()

const formData = reactive<LoginCredentials>({
  username: '',
})

const errors = reactive({
  username: '',
})

const errorMessage = ref('')
const loading = ref(false)

const validateField = (field: keyof LoginCredentials) => {
  errors[field] = ''
  
  if (field === 'username') {
    if (!formData.username.trim()) {
      errors.username = 'El nombre de usuario es requerido'
    } else if (formData.username.trim().length < 3) {
      errors.username = 'El nombre de usuario debe tener al menos 3 caracteres'
    }
  }
}

const validateForm = (): boolean => {
  let isValid = true
  errorMessage.value = ''
  
  // Reset errors
  errors.username = ''
  
  // Validate username
  if (!formData.username.trim()) {
    errors.username = 'El nombre de usuario es requerido'
    isValid = false
  } else if (formData.username.trim().length < 3) {
    errors.username = 'El nombre de usuario debe tener al menos 3 caracteres'
    isValid = false
  }
  
  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }
  
  loading.value = true
  errorMessage.value = ''
  
  try {
    const response = await authService.login(formData)
    emit('success', response)
  } catch (error) {
    const authError = error as AuthError
    errorMessage.value = authError.message
    emit('error', authError)
  } finally {
    loading.value = false
  }
}
</script>


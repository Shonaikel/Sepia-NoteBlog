<template>
  <AuthTemplate
    title="Iniciar Sesión"
    subtitle="Ingresa tu nombre de usuario para continuar"
  >
    <LoginForm
      @success="handleLoginSuccess"
      @error="handleLoginError"
    />
  </AuthTemplate>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import AuthTemplate from '../components/templates/AuthTemplate.vue'
import LoginForm from '../components/organisms/LoginForm.vue'
import type { AuthError } from '../services/auth.service'

const router = useRouter()

const handleLoginSuccess = (data: any) => {
  console.log('Login exitoso:', data)
  router.push('/notes')
}

const handleLoginError = (error: AuthError) => {
  console.error('Error en login:', error)
  // El error ya se muestra en el formulario
}
</script>


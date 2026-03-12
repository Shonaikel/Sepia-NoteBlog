<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4 py-12">
    <div class="w-full max-w-md">
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <div class="text-center mb-8">
          <slot name="header">
            <h1 class="text-3xl font-bold text-gray-800 mb-2">
              {{ title }}
            </h1>
            <p class="text-gray-600">
              {{ subtitle }}
            </p>
          </slot>
        </div>
        
        <slot />
        
        <div class="mt-6 text-center">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  subtitle?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Bienvenido',
  subtitle: 'Inicia sesión en tu cuenta'
})
</script>


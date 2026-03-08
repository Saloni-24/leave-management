<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="text-center animate-fade-in">
      <p class="font-display text-8xl font-semibold text-slate-800 mb-4">404</p>
      <h1 class="text-xl font-medium text-slate-300 mb-2">Page not found</h1>
      <p class="text-slate-500 text-sm mb-8">The page you are looking for does not exist.</p>
      <RouterLink to="/" class="btn-primary">Go home</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>

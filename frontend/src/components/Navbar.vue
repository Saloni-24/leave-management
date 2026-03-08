<template>
  <header class="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <RouterLink to="/" class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <span class="font-display font-semibold text-white text-lg">LeaveFlow</span>
        </RouterLink>
        <nav class="hidden sm:flex items-center gap-1">
          <template v-if="auth.isEmployee">
            <RouterLink to="/employee/dashboard" class="nav-link" :class="{ active: $route.path === '/employee/dashboard' }">Dashboard</RouterLink>
            <RouterLink to="/employee/apply" class="nav-link" :class="{ active: $route.path === '/employee/apply' }">Apply Leave</RouterLink>
          </template>
          <template v-else-if="auth.isEmployer">
            <RouterLink to="/employer/dashboard" class="nav-link" :class="{ active: $route.path === '/employer/dashboard' }">Dashboard</RouterLink>
          </template>
        </nav>
        <div class="flex items-center gap-3">
          <div class="hidden sm:flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center">
              <span class="text-brand-400 text-sm font-medium">{{ initials }}</span>
            </div>
            <div>
              <p class="text-sm font-medium text-slate-200 leading-none">{{ auth.user?.name }}</p>
              <p class="text-xs text-slate-500 capitalize mt-0.5">{{ auth.user?.role }}</p>
            </div>
          </div>
          <button @click="logout" class="btn-secondary text-xs px-3 py-1.5">Sign out</button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { useAuthStore } from "../store/auth";
const auth = useAuthStore();
const router = useRouter();
const initials = computed(() => (auth.user?.name || "").split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2));
const logout = () => { auth.logout(); router.push("/login"); };
</script>

<style scoped>
.nav-link { @apply px-3 py-1.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all duration-200; }
.nav-link.active { @apply text-brand-400 bg-brand-600/10; }
</style>

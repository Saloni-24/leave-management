<template>
  <div class="min-h-screen flex flex-col lg:flex-row">

    <!-- Left panel (desktop only) -->
    <div class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-brand-950 via-brand-900 to-slate-950 relative overflow-hidden h-screen">
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-20 left-20 w-72 h-72 bg-brand-500 rounded-full filter blur-3xl"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-brand-700 rounded-full filter blur-3xl"></div>
      </div>
      <div class="absolute top-8 left-10 z-10 flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <span class="font-display font-semibold text-white text-xl">LeaveFlow</span>
      </div>
      <div class="relative z-10 flex flex-col justify-center px-10 w-full h-full pb-20">
        <h2 class="font-display text-4xl font-light text-white mb-4 leading-tight">
          Streamline your<br />
          <span class="font-semibold text-brand-300">leave management</span>
        </h2>
        <p class="text-brand-200/70 text-base leading-relaxed mb-8">
          Apply, track, and manage employee leave requests with ease.
        </p>
        <div class="flex gap-8">
          <div>
            <p class="text-2xl font-display font-semibold text-white">99%</p>
            <p class="text-xs text-brand-300/60 mt-1">Uptime</p>
          </div>
          <div>
            <p class="text-2xl font-display font-semibold text-white">2min</p>
            <p class="text-xs text-brand-300/60 mt-1">Avg approval</p>
          </div>
          <div>
            <p class="text-2xl font-display font-semibold text-white">6</p>
            <p class="text-xs text-brand-300/60 mt-1">Leave types</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Right panel -->
    <div class="flex-1 flex flex-col min-h-screen bg-slate-950 lg:items-center lg:justify-center lg:p-12">

      <!-- Mobile logo â€” always at top -->
      <div class="flex lg:hidden items-center gap-2.5 px-6 pt-6 pb-0">
        <div class="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <span class="font-display font-semibold text-white text-lg">LeaveFlow</span>
      </div>

      <!-- Form â€” centered in remaining space on mobile, centered on desktop -->
      <div class="flex-1 lg:flex-none flex items-center justify-center w-full px-6 pb-20 lg:p-0">
        <div class="w-full max-w-sm animate-fade-in">
          <div class="mb-6">
            <h1 class="font-display text-2xl font-semibold text-white mb-1">Welcome back</h1>
            <p class="text-slate-400 text-sm">Sign in to your LeaveFlow account</p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label class="block text-xs font-medium text-slate-400 mb-1.5">Email address</label>
              <input v-model="form.email" type="email" placeholder="you@company.com" class="input-field" required />
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-400 mb-1.5">Password</label>
              <input v-model="form.password" type="password" placeholder="Enter your password" class="input-field" required />
            </div>
            <div v-if="error" class="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">{{ error }}</div>
            <button type="submit" class="btn-primary w-full" :disabled="loading">
              <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              {{ loading ? "Signing in..." : "Sign in" }}
            </button>
          </form>

          <p class="text-center text-sm text-slate-500 mt-5">
            Don't have an account?
            <RouterLink to="/register" class="text-brand-400 hover:text-brand-300 font-medium transition-colors">Create one</RouterLink>
          </p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, RouterLink } from "vue-router";
import { useAuthStore } from "../store/auth";

const router = useRouter();
const auth = useAuthStore();
const form = ref({ email: "", password: "" });
const loading = ref(false);
const error = ref("");

const handleLogin = async () => {
  error.value = "";
  loading.value = true;
  try {
    await auth.login(form.value);
    router.push(auth.isEmployee ? "/employee/dashboard" : "/employer/dashboard");
  } catch (err) {
    error.value = err.response?.data?.message || "Login failed.";
  } finally {
    loading.value = false;
  }
};
</script>
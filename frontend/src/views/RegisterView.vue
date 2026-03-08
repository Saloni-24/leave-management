<template>
  <div class="min-h-screen flex items-center justify-center p-6">
    <div class="w-full max-w-md animate-fade-in">
      <div class="flex items-center gap-2.5 mb-8">
        <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </div>
        <span class="font-display font-semibold text-white text-lg">LeaveFlow</span>
      </div>
      <div class="card p-8">
        <h1 class="font-display text-2xl font-semibold text-white mb-1">Create account</h1>
        <p class="text-slate-400 text-sm mb-6">Join LeaveFlow to manage your leave efficiently</p>
        <div class="grid grid-cols-2 gap-2 p-1 bg-slate-800 rounded-xl mb-6">
          <button type="button" v-for="role in ['employee', 'employer']" :key="role" @click="form.role = role"
            :class="['py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize', form.role === role ? 'bg-brand-600 text-white shadow' : 'text-slate-400 hover:text-slate-200']">
            {{ role }}
          </button>
        </div>
        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1.5">Full name</label>
            <input v-model="form.name" type="text" placeholder="Jane Smith" class="input-field" required />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1.5">Work email</label>
            <input v-model="form.email" type="email" placeholder="jane@company.com" class="input-field" required />
          </div>
          <div v-if="form.role === 'employee'">
            <label class="block text-xs font-medium text-slate-400 mb-1.5">Department <span class="text-slate-600">(optional)</span></label>
            <input v-model="form.department" type="text" placeholder="Engineering, Design..." class="input-field" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1.5">Password</label>
            <input v-model="form.password" type="password" placeholder="Min. 6 characters" class="input-field" required />
          </div>
          <div v-if="error" class="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">{{ error }}</div>
          <button type="submit" class="btn-primary w-full mt-2" :disabled="loading">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
            {{ loading ? "Creating account..." : "Create account" }}
          </button>
        </form>
      </div>
      <p class="text-center text-sm text-slate-500 mt-5">
        Already have an account?
        <RouterLink to="/login" class="text-brand-400 hover:text-brand-300 font-medium">Sign in</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, RouterLink } from "vue-router";
import { useAuthStore } from "../store/auth";
const router = useRouter();
const auth = useAuthStore();
const loading = ref(false);
const error = ref("");
const form = ref({ name: "", email: "", password: "", role: "employee", department: "" });
const handleRegister = async () => {
  error.value = ""; loading.value = true;
  try {
    await auth.register(form.value);
    router.push(form.value.role === "employee" ? "/employee/dashboard" : "/employer/dashboard");
  } catch (err) {
    const d = err.response?.data;
    error.value = d?.errors?.length ? d.errors.map(e => e.message).join(". ") : d?.message || "Registration failed.";
  } finally { loading.value = false; }
};
</script>

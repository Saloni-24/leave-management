<template>
  <div class="min-h-screen">
    <Navbar />
    <main class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="mb-8 animate-fade-in">
        <RouterLink to="/employee/dashboard" class="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 mb-4">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          Back to dashboard
        </RouterLink>
        <h1 class="font-display text-3xl font-semibold text-white mb-1">Apply for Leave</h1>
        <p class="text-slate-400 text-sm">Fill in the details below to submit your leave request</p>
      </div>
      <div class="card p-8 animate-slide-up">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-2">Leave Type <span class="text-red-400">*</span></label>
            <div class="grid grid-cols-3 gap-2">
              <button v-for="type in leaveTypes" :key="type.value" type="button" @click="form.leaveType = type.value"
                :class="['p-3 rounded-xl border text-left transition-all duration-200', form.leaveType === type.value ? 'bg-brand-600/15 border-brand-500/40 text-brand-300' : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600']">
                <span class="w-8 h-8 rounded-lg bg-brand-600/30 text-brand-300 font-bold text-sm flex items-center justify-center mb-2">{{ type.icon }}</span>
                <span class="text-xs font-medium capitalize">{{ type.label }}</span>
              </button>
            </div>
            <p v-if="errors.leaveType" class="text-xs text-red-400 mt-1.5">{{ errors.leaveType }}</p>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-medium text-slate-400 mb-1.5">Start Date <span class="text-red-400">*</span></label>
              <input v-model="form.startDate" type="date" :min="today" class="input-field" />
              <p v-if="errors.startDate" class="text-xs text-red-400 mt-1">{{ errors.startDate }}</p>
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-400 mb-1.5">End Date <span class="text-red-400">*</span></label>
              <input v-model="form.endDate" type="date" :min="form.startDate || today" class="input-field" />
              <p v-if="errors.endDate" class="text-xs text-red-400 mt-1">{{ errors.endDate }}</p>
            </div>
          </div>
          <div v-if="duration > 0" class="flex items-center gap-2 p-3 bg-brand-600/10 border border-brand-500/20 rounded-xl">
            <svg class="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p class="text-sm text-brand-300">Duration: <strong>{{ duration }} day{{ duration !== 1 ? "s" : "" }}</strong></p>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-400 mb-1.5">Reason <span class="text-red-400">*</span></label>
            <textarea v-model="form.reason" rows="4" placeholder="Please provide a detailed reason (min. 10 characters)..." class="input-field resize-none"></textarea>
            <div class="flex items-center justify-between mt-1">
              <p v-if="errors.reason" class="text-xs text-red-400">{{ errors.reason }}</p>
              <span v-else class="text-xs text-slate-600">{{ form.reason.length }}/500</span>
            </div>
          </div>
          <div v-if="apiError" class="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">{{ apiError }}</div>
          <div v-if="success" class="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-sm text-emerald-400">Leave application submitted successfully!</div>
          <div class="flex gap-3 pt-2">
            <RouterLink to="/employee/dashboard" class="btn-secondary flex-1 text-center">Cancel</RouterLink>
            <button type="submit" class="btn-primary flex-1" :disabled="loading">
              <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
              {{ loading ? "Submitting..." : "Submit Application" }}
            </button>
          </div>
        </form>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { leaveAPI } from "../api";
import Navbar from "../components/Navbar.vue";

const router = useRouter();
const loading = ref(false);
const apiError = ref("");
const success = ref(false);
const today = new Date().toISOString().split("T")[0];
const form = ref({ leaveType: "", startDate: "", endDate: "", reason: "" });
const errors = ref({});
const leaveTypes = [
  { value: "sick", label: "Sick", icon: "S" },
  { value: "casual", label: "Casual", icon: "C" },
  { value: "annual", label: "Annual", icon: "A" },
  { value: "maternity", label: "Maternity", icon: "M" },
  { value: "paternity", label: "Paternity", icon: "P" },
  { value: "unpaid", label: "Unpaid", icon: "U" },
];
const duration = computed(() => {
  if (!form.value.startDate || !form.value.endDate) return 0;
  const diff = new Date(form.value.endDate) - new Date(form.value.startDate);
  return diff >= 0 ? Math.floor(diff / 86400000) + 1 : 0;
});
const validate = () => {
  const e = {};
  if (!form.value.leaveType) e.leaveType = "Please select a leave type.";
  if (!form.value.startDate) e.startDate = "Start date is required.";
  if (!form.value.endDate) e.endDate = "End date is required.";
  else if (form.value.endDate < form.value.startDate) e.endDate = "End date must be after start date.";
  if (!form.value.reason.trim()) e.reason = "Reason is required.";
  else if (form.value.reason.trim().length < 10) e.reason = "Reason must be at least 10 characters.";
  else if (form.value.reason.length > 500) e.reason = "Reason cannot exceed 500 characters.";
  errors.value = e;
  return Object.keys(e).length === 0;
};
const handleSubmit = async () => {
  if (!validate()) return;
  loading.value = true; apiError.value = "";
  try {
    await leaveAPI.apply(form.value);
    success.value = true;
    setTimeout(() => router.push("/employee/dashboard"), 1500);
  } catch (err) {
    const d = err.response?.data;
    apiError.value = d?.errors?.length ? d.errors.map(e => e.message).join(". ") : d?.message || "Failed to submit application.";
  } finally { loading.value = false; }
};
</script>

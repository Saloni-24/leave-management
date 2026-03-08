<template>
  <div class="min-h-screen">
    <Navbar />
    <main class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="flex items-start justify-between mb-8 animate-fade-in">
        <div>
          <h1 class="font-display text-3xl font-semibold text-white mb-1">Good {{ greeting }}, <em class="not-italic text-brand-400">{{ firstName }}</em></h1>
          <p class="text-slate-400 text-sm">Here is the status of your leave applications</p>
        </div>
        <RouterLink to="/employee/apply" class="btn-primary">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
          Apply for Leave
        </RouterLink>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="card p-4 animate-slide-up">
          <p class="text-xs text-slate-500 mb-2">{{ stat.label }}</p>
          <p class="text-2xl font-display font-semibold" :class="stat.color">{{ stat.value }}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 mb-6">
        <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value"
          :class="['px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200', activeFilter === f.value ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800']">
          {{ f.label }} <span v-if="f.count > 0" class="ml-1.5 opacity-60">{{ f.count }}</span>
        </button>
      </div>
      <div v-if="loading" class="flex items-center justify-center py-20">
        <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
      </div>
      <div v-else-if="filteredLeaves.length === 0" class="card p-12 text-center">
        <div class="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
          <svg class="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
        </div>
        <p class="text-slate-400 font-medium mb-1">No leave applications</p>
        <p class="text-slate-600 text-sm">{{ activeFilter === "all" ? "Apply for your first leave above." : `No ${activeFilter} applications.` }}</p>
      </div>
      <div v-else class="grid gap-4 sm:grid-cols-2">
        <LeaveCard v-for="leave in filteredLeaves" :key="leave._id" :leave="leave" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useAuthStore } from "../store/auth";
import { leaveAPI } from "../api";
import Navbar from "../components/Navbar.vue";
import LeaveCard from "../components/LeaveCard.vue";

const auth = useAuthStore();
const leaves = ref([]);
const loading = ref(true);
const activeFilter = ref("all");
const firstName = computed(() => auth.user?.name?.split(" ")[0] || "there");
const greeting = computed(() => { const h = new Date().getHours(); return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening"; });
const stats = computed(() => [
  { label: "Total Applications", value: leaves.value.length, color: "text-white" },
  { label: "Pending", value: leaves.value.filter(l => l.status === "pending").length, color: "text-amber-400" },
  { label: "Approved", value: leaves.value.filter(l => l.status === "approved").length, color: "text-emerald-400" },
  { label: "Rejected", value: leaves.value.filter(l => l.status === "rejected").length, color: "text-red-400" },
]);
const filters = computed(() => [
  { label: "All", value: "all", count: leaves.value.length },
  { label: "Pending", value: "pending", count: leaves.value.filter(l => l.status === "pending").length },
  { label: "Approved", value: "approved", count: leaves.value.filter(l => l.status === "approved").length },
  { label: "Rejected", value: "rejected", count: leaves.value.filter(l => l.status === "rejected").length },
]);
const filteredLeaves = computed(() => activeFilter.value === "all" ? leaves.value : leaves.value.filter(l => l.status === activeFilter.value));
onMounted(async () => {
  try { const { data } = await leaveAPI.getMyLeaves(); leaves.value = data.leaves; }
  catch (e) { console.error(e); }
  finally { loading.value = false; }
});
</script>

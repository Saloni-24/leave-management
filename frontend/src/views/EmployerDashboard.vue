<template>
  <div class="min-h-screen">
    <Navbar />
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="mb-8 animate-fade-in">
        <h1 class="font-display text-3xl font-semibold text-white mb-1">Leave Requests</h1>
        <p class="text-slate-400 text-sm">Review and manage all employee leave applications</p>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="card p-4 animate-slide-up">
          <p class="text-xs text-slate-500 mb-2">{{ stat.label }}</p>
          <p class="text-2xl font-display font-semibold" :class="stat.color">{{ stat.value }}</p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2 mb-6">
        <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value; fetchLeaves()"
          :class="['px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200', activeFilter === f.value ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800']">
          {{ f.label }}
        </button>
        <div class="ml-auto text-xs text-slate-600">{{ total }} total request{{ total !== 1 ? "s" : "" }}</div>
      </div>
      <transition name="fade">
        <div v-if="reviewModal.open" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" @click="closeModal"></div>
          <div class="relative card p-6 w-full max-w-md animate-slide-up">
            <h3 class="font-display text-lg font-semibold text-white mb-1">{{ reviewModal.action === "approve" ? "Approve" : "Reject" }} Leave Request</h3>
            <p class="text-slate-400 text-sm mb-4">Add an optional note for the employee.</p>
            <textarea v-model="reviewModal.note" rows="3" placeholder="Optional review note..." class="input-field resize-none mb-4"></textarea>
            <div class="flex gap-3">
              <button @click="closeModal" class="btn-secondary flex-1">Cancel</button>
              <button @click="submitReview" :class="reviewModal.action === 'approve' ? 'btn-success flex-1' : 'btn-danger flex-1'" :disabled="reviewLoading">
                <svg v-if="reviewLoading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
                Confirm {{ reviewModal.action }}
              </button>
            </div>
          </div>
        </div>
      </transition>
      <div v-if="loading" class="flex items-center justify-center py-20">
        <svg class="w-8 h-8 animate-spin text-brand-500" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
      </div>
      <div v-else-if="leaves.length === 0" class="card p-12 text-center">
        <div class="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
          <svg class="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
        </div>
        <p class="text-slate-400 font-medium">No leave requests found</p>
      </div>
      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <LeaveCard v-for="leave in leaves" :key="leave._id" :leave="leave" :show-actions="true"
          @approve="openModal(leave._id, 'approve')" @reject="openModal(leave._id, 'reject')" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { leaveAPI } from "../api";
import Navbar from "../components/Navbar.vue";
import LeaveCard from "../components/LeaveCard.vue";

const leaves = ref([]);
const loading = ref(true);
const reviewLoading = ref(false);
const total = ref(0);
const activeFilter = ref("all");
const reviewModal = ref({ open: false, leaveId: null, action: "", note: "" });
const filters = [{ label: "All", value: "all" }, { label: "Pending", value: "pending" }, { label: "Approved", value: "approved" }, { label: "Rejected", value: "rejected" }];
const stats = computed(() => [
  { label: "Total", value: total.value, color: "text-white" },
  { label: "Pending", value: leaves.value.filter(l => l.status === "pending").length, color: "text-amber-400" },
  { label: "Approved", value: leaves.value.filter(l => l.status === "approved").length, color: "text-emerald-400" },
  { label: "Rejected", value: leaves.value.filter(l => l.status === "rejected").length, color: "text-red-400" },
]);
const fetchLeaves = async () => {
  loading.value = true;
  try {
    const params = activeFilter.value !== "all" ? { status: activeFilter.value } : {};
    const { data } = await leaveAPI.getAllLeaves(params);
    leaves.value = data.leaves; total.value = data.total;
  } catch (e) { console.error(e); }
  finally { loading.value = false; }
};
const openModal = (id, action) => { reviewModal.value = { open: true, leaveId: id, action, note: "" }; };
const closeModal = () => { reviewModal.value = { open: false, leaveId: null, action: "", note: "" }; };
const submitReview = async () => {
  reviewLoading.value = true;
  try {
    await leaveAPI.reviewLeave(reviewModal.value.leaveId, { status: reviewModal.value.action === "approve" ? "approved" : "rejected", reviewNote: reviewModal.value.note });
    closeModal(); await fetchLeaves();
  } catch (e) { console.error(e); }
  finally { reviewLoading.value = false; }
};
onMounted(fetchLeaves);
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

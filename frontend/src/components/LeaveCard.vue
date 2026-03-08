<template>
  <div class="card p-5 hover:border-slate-700 transition-all duration-200 animate-slide-up">
    <div class="flex items-start justify-between gap-4 mb-4">
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-1">
          <span class="font-medium text-slate-100 truncate">{{ leave.employee?.name || "You" }}</span>
          <span v-if="leave.employee?.department" class="text-xs text-slate-500">- {{ leave.employee.department }}</span>
        </div>
        <p class="text-xs text-slate-500">{{ leave.employee?.email }}</p>
      </div>
      <StatusBadge :status="leave.status" />
    </div>

    <div class="grid grid-cols-2 gap-3 mb-4">
      <div class="bg-slate-800/50 rounded-xl p-3">
        <p class="text-xs text-slate-500 mb-1">Leave Type</p>
        <p class="text-sm font-medium text-slate-200 capitalize">{{ leave.leaveType }}</p>
      </div>
      <div class="bg-slate-800/50 rounded-xl p-3">
        <p class="text-xs text-slate-500 mb-1">Duration</p>
        <p class="text-sm font-medium text-slate-200">{{ leave.totalDays }} day{{ leave.totalDays !== 1 ? "s" : "" }}</p>
      </div>
    </div>

    <div class="flex items-center gap-2 text-xs text-slate-400 mb-3">
      <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <span>{{ formatDate(leave.startDate) }} to {{ formatDate(leave.endDate) }}</span>
    </div>

    <p class="text-sm text-slate-400 leading-relaxed border-t border-slate-800 pt-3">
      <span class="text-slate-500 text-xs uppercase tracking-wider font-medium">Reason: </span>{{ leave.reason }}
    </p>

    <div v-if="leave.reviewNote" class="mt-3 p-3 bg-slate-800/40 rounded-xl border border-slate-700">
      <p class="text-xs text-slate-500 mb-1">Review Note</p>
      <p class="text-sm text-slate-300">{{ leave.reviewNote }}</p>
    </div>

    <div v-if="showActions && leave.status === 'pending'" class="flex gap-2 mt-4 pt-4 border-t border-slate-800">
      <button @click="$emit('approve', leave._id)" :disabled="loading" class="btn-success flex-1 text-xs py-2">
        Approve
      </button>
      <button @click="$emit('reject', leave._id)" :disabled="loading" class="btn-danger flex-1 text-xs py-2">
        Reject
      </button>
    </div>

    <div class="mt-3 flex items-center justify-between">
      <span class="text-xs text-slate-600">Applied {{ timeAgo(leave.createdAt) }}</span>
      <span v-if="leave.reviewedBy" class="text-xs text-slate-600">Reviewed by {{ leave.reviewedBy?.name }}</span>
    </div>
  </div>
</template>

<script setup>
import StatusBadge from "./StatusBadge.vue";

const props = defineProps({
  leave: { type: Object, required: true },
  showActions: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
});

defineEmits(["approve", "reject"]);

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const timeAgo = (date) => {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return mins + "m ago";
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs + "h ago";
  return Math.floor(hrs / 24) + "d ago";
};
</script>
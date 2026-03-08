<template>
  <span :class="badgeClass">
    <span class="w-1.5 h-1.5 rounded-full" :class="dotClass"></span>
    <span class="capitalize">{{ status }}</span>
  </span>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({ status: String });
const badgeClass = computed(() => ({ "badge-pending": props.status === "pending", "badge-approved": props.status === "approved", "badge-rejected": props.status === "rejected" }));
const dotClass = computed(() => ({ "bg-amber-400": props.status === "pending", "bg-emerald-400": props.status === "approved", "bg-red-400": props.status === "rejected" }));
</script>

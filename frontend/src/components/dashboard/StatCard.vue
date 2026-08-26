<template>
  <div :class="['bg-white rounded-2xl p-6 shadow-sm border flex items-center space-x-4 hover:shadow-md transition-shadow relative overflow-hidden', borderColorClass]">
    <div v-if="sideBarClass" :class="['absolute right-0 top-0 bottom-0 w-2', sideBarClass]"></div>
    <div :class="['h-12 w-12 rounded-full flex items-center justify-center shrink-0', iconBgClass, iconTextClass]">
      <slot name="icon"></slot>
    </div>
    <div>
      <p class="text-sm font-medium text-slate-500 uppercase tracking-wide">{{ title }}</p>
      <p :class="['text-3xl font-bold', valueTextClass || iconTextClass]">{{ value }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  value: string | number;
  borderColorClass: string;
  sideBarClass?: string;
  iconBgClass: string;
  iconTextClass: string;
  valueTextClass?: string;
}>();
</script>

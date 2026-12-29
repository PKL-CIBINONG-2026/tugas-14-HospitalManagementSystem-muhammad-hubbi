<script setup lang="ts">
import type { MenuIcon as MenuIconName } from '../../types/menu';

defineProps<{
  name: MenuIconName;
}>();
</script>

<template>
  <svg
    class="menu-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'home'">
      <path d="m4 10 8-6 8 6v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M9 20v-6h6v6" />
    </template>
    <template v-else-if="name === 'list'">
      <path d="M10 6h10M10 12h10M10 18h10" />
      <path d="M4 6h1M4 12h1M4 18h1" stroke-width="3" />
      <path d="M2.5 9.5 5 7V4" />
    </template>
    <template v-else-if="name === 'queue'">
      <rect x="3" y="8" width="11" height="12" rx="1.5" />
      <path d="M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-5M8 12h3M8 16h3" />
    </template>
    <template v-else-if="name === 'calendar'">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4M17 3v4M3 10h18M7 14h.01M11 14h.01M15 14h.01M7 17h.01M11 17h.01M15 17h.01" />
    </template>
    <template v-else-if="name === 'calendar-check'">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4M17 3v4M3 10h18m-13 6 2 2 4-4" />
    </template>
    <template v-else>
      <path d="M4 20h16M6 20V9h4v11m4 0V4h4v16" />
    </template>
  </svg>
</template>

<style scoped>
.menu-icon {
  width: 20px;
  height: 20px;
  flex: 0 0 20px;
  color: #403e50;
}
</style>

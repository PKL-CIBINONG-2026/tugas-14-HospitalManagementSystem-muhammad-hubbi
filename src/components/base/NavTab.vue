<script setup lang="ts">
import { ref } from 'vue';
import { tabs } from '../../constants/patients';
const selectedTab = ref('Rencana Penunjang');
function selectTab(tab: string): void {
  selectedTab.value = tab;
}
</script>
<template>
  <nav class="flex min-h-7.25 items-stretch overflow-x-auto rounded-[5px] bg-[#27a590]" aria-label="Menu pasien">
    <button v-for="tab in tabs" :key="tab" class="flex shrink-0 items-center gap-1.5 px-2.5 text-[10px] text-[#eafffc]"
      :class="{ 'bg-[#218f80] font-bold': selectedTab === tab }" type="button" @click="selectTab(tab)">
      <svg v-if="tab === 'Rencana Penunjang'" class="h-3.25 w-3.25 stroke-current" viewBox="0 0 20 20" fill="none"
        stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 9.5 10 4l6 5.5v6a1 1 0 0 1-1 1h-3v-5H8v5H5a1 1 0 0 1-1-1z" />
      </svg>
      {{ tab }}
    </button>
  </nav>
</template>
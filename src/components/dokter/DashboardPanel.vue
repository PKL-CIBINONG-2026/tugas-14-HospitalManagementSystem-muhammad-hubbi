<script setup lang="ts">
defineProps<{
  title: string;
  icon: 'vitals' | 'lab' | 'prescription' | 'body' | 'procedure' | 'glucose';
}>();
</script>

<template>
  <section
    class="relative flex min-h-58.25 min-w-0 flex-col overflow-hidden rounded-[5px] border border-[#e8eeec] bg-white">
    <header class="flex min-h-7.5 items-center gap-1.5 bg-[#e7f5f2] px-2.25 text-[#009e8c]">
      <span class="inline-flex h-3.75 w-3.75 shrink-0" aria-hidden="true">
        <svg class="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
          stroke-linecap="round" stroke-linejoin="round">
          <template v-if="icon === 'vitals'">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
              <path d="M19.5 13.572L12 21l-2.896-2.868m-6.117-8.104A5 5 0 0 1 12 7.006a5 5 0 1 1 7.5 6.572"></path>
              <path d="M3 13h2l2 3l2-6l1 3h3"></path>
            </g>
          </template>
          <template v-else-if="icon === 'lab'">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
              <path d="M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"></path>
              <path
                d="M12 7c1.956 0 3.724.802 5 2.095l-2.956 2.904a3 3 0 0 0-2.038-.799a3 3 0 0 0-2.038.798L7.012 9.095a6.98 6.98 0 0 1 5-2.095">
              </path>
            </g>
          </template>
          <template v-else-if="icon === 'prescription'">
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M6 19V3h4.5a4.5 4.5 0 1 1 0 9H6m13 9l-9-9m3 9l6-6"></path>
          </template>
          <template v-else-if="icon === 'body'">
            <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4v-10"></path>
            <path
              d="M12 7c1.956 0 3.724 .802 5 2.095l-2.956 2.904a3 3 0 0 0 -2.038 -.799a3 3 0 0 0 -2.038 .798l-2.956 -2.903a6.979 6.979 0 0 1 5 -2.095">
            </path>
          </template>
          <template v-else-if="icon === 'procedure'">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
              <path d="M6 4H5a2 2 0 0 0-2 2v3.5a5.5 5.5 0 0 0 11 0V6a2 2 0 0 0-2-2h-1"></path>
              <path d="M8 15a6 6 0 1 0 12 0v-3m-9-9v2M6 3v2"></path>
              <path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0"></path>
            </g>
          </template>
          <template v-else>
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
              <path
                d="M10.07 15.34c1.115.88 2.74.88 3.855 0s1.398-2.388.671-3.575L12 8l-2.602 3.765c-.726 1.187-.443 2.694.672 3.575">
              </path>
              <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"></path>
            </g>
          </template>
        </svg>
      </span>
      <h2 class="m-0 truncate text-[13px] font-semibold">{{ title }}</h2>
    </header>
    <div class="flex-1 px-2 pt-1.75 pb-6.25">
      <slot />
    </div>
    <a class="absolute right-2.25 bottom-1.5 text-[11px] text-[#5d5c66] underline" href="#" @click.prevent>
      Lihat Semua <span class="no-underline" aria-hidden="true">→</span>
    </a>
  </section>
</template>

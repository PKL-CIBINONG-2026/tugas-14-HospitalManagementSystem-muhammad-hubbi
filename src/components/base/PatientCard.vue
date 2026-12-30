<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  department: string;
  patientCode: string;
  payer_type: string;
  name: string;
  record: string;
  age: string;
  doctor: string;
  critical?: boolean;
  active?: boolean;
  cito: boolean;
  isDetail?: boolean;
}>();

const emit = defineEmits<{
  select: [];
}>();

const isCompleted = computed(() => props.department === 'SELESAI');
const isOrangeDepartment = computed(() =>
  ['LABORATORIUM', 'RADIOLOGI', 'RESCHEDULED', 'FISIOTERAPI'].includes(props.department),
);
const isGreenDepartment = computed(() => ['VERIFIKASI RM', 'KONSUL GIZI'].includes(props.department));
</script>

<template>
  <button type="button"
    class="w-full cursor-pointer rounded-[5px] border border-[#e8ebea] bg-white px-2.25 pt-2.25 pb-2 text-left text-[9px] leading-[1.4] text-[#797a83] disabled:cursor-not-allowed"
    :class="{
      'shadow-[0_1px_5px_#152d2820]': active,
      'border-[#12a88d] bg-[#effbf7]': active && isGreenDepartment,
    }" :disabled="isCompleted" :aria-pressed="active" @click="emit('select')">
      <div class="mb-1 flex items-center justify-between gap-2">
        <span class="inline-block rounded-[3px] bg-[#e8ecef] px-1.5 py-0.75 text-[8px] font-bold text-[#82838b]"
          :class="{
            'bg-[#3197e7]! text-white!': active && !isOrangeDepartment && !isGreenDepartment,
            'bg-[#ff914d]! text-white!': active && isOrangeDepartment,
            'bg-[#e1f6ef]! text-[#12a88d]!': active && isGreenDepartment,
          }">{{ department }}</span>
        <span class="inline-flex shrink-0 items-center gap-1 text-[10px] text-[#258ff0]">
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="10" cy="7" r="4"></circle>
            <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          {{ patientCode }}
        </span>
      </div>
    <h3 class="mb-0.5 truncate text-[10px] font-bold text-[#777782]"><span v-if="cito && !isDetail" class="text-red-500">(CITO)
      </span>{{ name }}</h3>
    <p class="my-px truncate">{{ record }} <span class="text-[#8a8991]">|</span> <strong
        class="text-[#12a88d]">{{ age }}</strong></p>
    <p class="my-px truncate" v-if="isDetail">
      {{ payer_type }} - RG0006
      <span v-if="critical"
        class="ml-0.75 rounded-xs bg-[#ff4c5a] px-1 py-0.5 text-[8px] font-bold text-white">KRITIS</span>
    </p>
    <p v-if="isDetail" class="my-px truncate font-bold text-[#12a88d]">{{ doctor }} <span
        class="font-normal text-[#8a8991]">| POLI THT</span></p>
  </button>
</template>

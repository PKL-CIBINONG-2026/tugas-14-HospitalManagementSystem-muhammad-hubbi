<script setup lang="ts">
import type { PatientReservation } from '../../types/patient-reservation';

defineProps<{
  reservation: PatientReservation;
}>();
</script>

<template>
  <article class="overflow-hidden rounded-[5px] border border-[#e7e9e8] bg-white">
    <header class="flex min-h-10 items-center gap-1.5 bg-[#e5f5f1] px-3 text-[11px] font-semibold text-[#009e8c]">
      <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke="currentColor" stroke-width="2" />
        <path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="2" />
        <path d="m12 8 1 2.5 2.5 1-2.5 1L12 15l-1-2.5-2.5-1 2.5-1L12 8Z" fill="currentColor" />
      </svg>
      <span>{{ reservation.code }}</span>
      <span
        v-if="reservation.critical"
        class="ml-auto rounded-sm bg-[#ff4d5a] px-2.5 py-1 text-[9px] font-bold text-white"
      >CITO</span>
    </header>
    <div class="flex min-h-33 flex-col px-2.5 pt-2.5 pb-2">
      <div class="text-[10px] leading-[1.4] text-[#687385]">
        <p class="mb-0.5 uppercase">Asal Tindakan</p>
        <p>{{ reservation.referringDoctor }}</p>
      </div>
      <div class="mt-3 text-[10px] leading-[1.4] text-[#687385]">
        <p class="mb-0.5 uppercase">Tindakan Diminta</p>
        <p>
          {{ reservation.requestedActions }}<template v-if="reservation.additionalActions">
            , +{{ reservation.additionalActions }} Tindakan Lainnya
          </template>
        </p>
      </div>
      <button
        class="ml-auto mt-5 inline-flex min-h-7.25 items-center gap-2 rounded-sm bg-[#19c563] px-3.5 text-[10px] font-semibold text-white shadow-[0_2px_5px_#19c56340]"
        type="button"
      >
        Lihat Selengkapnya
        <span aria-hidden="true">→</span>
      </button>
    </div>
  </article>
</template>

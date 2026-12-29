<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import DoctorPatientQueue from '../components/base/PatientQueue.vue';
import PatientSummaryCard from '../components/base/PatientSummaryCard.vue';
import PatientReservationCard from '../components/laboratory/PatientReservationCard.vue';
import { patientReservations } from '../constants/patient-reservations';

const dashboardLayout = ref<HTMLElement | null>(null);
const scaleOverflow = ref(0);
let dashboardResizeObserver: ResizeObserver | undefined;

function updateScaleOverflow(): void {
  if (dashboardLayout.value) {
    scaleOverflow.value = dashboardLayout.value.offsetHeight * 0.2;
  }
}

onMounted(() => {
  updateScaleOverflow();
  if (dashboardLayout.value) {
    dashboardResizeObserver = new ResizeObserver(updateScaleOverflow);
    dashboardResizeObserver.observe(dashboardLayout.value);
  }
});

onBeforeUnmount(() => {
  dashboardResizeObserver?.disconnect();
});


</script>
<template>
  <div>
    <div ref="dashboardLayout" :style="{ marginBottom: `${scaleOverflow}px` }"
      class="origin-top-left grid w-[83.333333%] gap-2 bg-[#f4f8f7] p-2 font-[Arial,Helvetica,sans-serif] text-[11px] text-[#666875] scale-[1.2] md:grid-cols-12 pt-5 pl-5">
      <DoctorPatientQueue class="md:col-span-3" :is-medicine="true" />

      <main class="flex min-w-0 flex-col gap-2 md:col-span-9">

        <div class="flex flex-row text-[1rem] items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
            <path d="M0 0h24v24H0z" fill="none" />
            <path fill="none" stroke="#0e9f02" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="m11 5l-7 7l7 7m-7-7h16" />
          </svg>
          <p> Informasi Reservasi</p>

          <div class="text-[0.7em]">
            &#9679;
            <span class="text-green-700">Daftar Reservasi</span>
            / RG0812
          </div>

        </div>

        <PatientSummaryCard :is-detail="true" />

        <div>
          <div class="bg-[#009b8925] p-3 rounded-t-[0.7em] flex flex-row justify-between items-center">
            <div class="flex flex-row text-xs gap-2 items-center">
              <svg viewBox="0 0 24 24" width="1.2em" height="1.2em" class="ti">
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M6 19V3h4.5a4.5 4.5 0 1 1 0 9H6m13 9l-9-9m3 9l6-6"></path>
              </svg>
              <p>Peresepan Obat</p>
              <span class="bg-[#10957F] pt-1 pb-1 pr-2 pl-2 text-[0.9em] text-white rounded-[0.5em]">Obat Jadi</span>
            </div>
            <div>
              <p>Draf disimpan pada 12 Jun 2025 12:12</p>
            </div>
          </div>
        </div>

      </main>
    </div>

    <footer class="bg-white px-5 py-4 text-sm text-[#687385]">
      © 2026 SIMRS - Lingkar Sembilan Titian Media
    </footer>
  </div>
</template>
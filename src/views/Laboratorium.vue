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
      <DoctorPatientQueue class="md:col-span-3" />

      <main class="flex min-w-0 flex-col gap-2 md:col-span-9">


        <PatientSummaryCard :is-detail="false" />


        <section class="rounded-[5px] bg-white px-2.5 pt-2.25 pb-1.75 shadow-[0_1px_5px_#152d2818]">
          <h2 class="mb-3 text-[12px] font-semibold text-[#596579]">Reservasi Pasien</h2>
          <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
            <PatientReservationCard
              v-for="reservation in patientReservations"
              :key="reservation.code"
              :reservation="reservation"
            />
          </div>
        </section>


      </main>
    </div>

    <footer class="bg-white px-5 py-4 text-sm text-[#687385]">
      © 2026 SIMRS - Lingkar Sembilan Titian Media
    </footer>
  </div>
</template>
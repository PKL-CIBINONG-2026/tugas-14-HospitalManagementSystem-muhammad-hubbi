<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import DoctorPatientQueue from '../components/base/PatientQueue.vue';
import PatientSummaryCard from '../components/base/PatientSummaryCard.vue';
import PatientReservationCard from '../components/laboratory/PatientReservationCard.vue';
import notFoundSvg from '../assets/404 Error-amico.svg';
import { useRoute } from 'vue-router';
import { getPatientSummary, patientsData } from '../constants/patient-data';

const dashboardLayout = ref<HTMLElement | null>(null);
const scaleOverflow = ref(0);
let dashboardResizeObserver: ResizeObserver | undefined;
const route = useRoute();
const patient = computed(
  () => patientsData.find(
    (patient) => patient.medicalRecordNumber === route.params.id
  )
);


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

      <main class="flex min-w-0 flex-col gap-2 md:col-span-9" v-if="patient">


        <PatientSummaryCard :is-detail="false" :patient="getPatientSummary(patient)" />


        <section class="rounded-[5px] bg-white px-2.5 pt-2.25 pb-1.75 shadow-[0_1px_5px_#152d2818]">
          <h2 class="mb-3 text-[12px] font-semibold text-[#596579]">Reservasi Pasien</h2>
          <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
            <PatientReservationCard v-for="reservation in patient.patientReservations" :key="reservation.reservationCode"
              :reservation="reservation" />
          </div>
        </section>


      </main>
      <main v-else-if="route.params.id"
        class="flex min-h-[calc(83.333333vh)] flex-col items-center justify-center px-6 text-center md:col-span-9">
        <img :src="notFoundSvg" alt="" class="mb-5 w-full max-w-90 object-contain">
        <h1 class="m-0 text-lg font-bold text-[#344054]">Data pasien tidak ditemukan</h1>
        <p class="mt-1 text-[11px] text-[#89909e]">
          Tidak ada data pasien dengan ID
          <strong class="font-semibold text-[#687385]">{{ route.params.id }}</strong>
        </p>
      </main>
      <main v-else
        class="flex min-h-[calc(83.333333vh)] flex-col items-center justify-center px-6 text-center md:col-span-9">
        <img src="https://simrs-ui.lingkarhub.com/assets/img/dashboard-empty-illust.svg" alt="" aria-hidden="true"
          class="mb-5 w-full max-w-90 object-contain">
        <h1 class="m-0 text-lg font-bold text-[#344054]">Silakan pilih data pasien</h1>
        <p class="mt-1 text-[11px] text-[#89909e]">Informasi detail terkait pasien akan ditampilkan di sini</p>
      </main>
    </div>

    <footer class="bg-white px-5 py-4 text-sm text-[#687385]">
      © 2026 SIMRS - Lingkar Sembilan Titian Media
    </footer>
  </div>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import DashboardPanel from '../components/dokter/DashboardPanel.vue';
import DoctorPatientQueue from '../components/base/PatientQueue.vue';
import PatientSummaryCard from '../components/base/PatientSummaryCard.vue';
import { tabs } from '../constants/patients';
import { useRoute } from 'vue-router';
import { getPatientSummary, patientsData } from '../constants/patient-data';
import { formatDate } from '../helper/formatDate';
import notFoundSvg from '../assets/404 Error-amico.svg';

const selectedTab = ref('Rencana Penunjang');
const historyExpanded = ref(false);
const dashboardLayout = ref<HTMLElement | null>(null);
const scaleOverflow = ref(0);
let dashboardResizeObserver: ResizeObserver | undefined;
const route = useRoute();

const patient = computed(
  () => patientsData.find(
    (patient) => patient.medicalRecordNumber === route.params.id
  )
);

const latestSupportingHistory = computed(() =>
  patient.value?.supportingHistory.reduce((latest, item) =>
    item.date > latest.date ? item : latest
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

function selectTab(tab: string): void {
  selectedTab.value = tab;
}

const vitalMetrics = [
  { key: 'bloodPressureMmHg', label: 'TD (mmHg)', icon: "https://simrs-ui.lingkarhub.com/assets/img/icons/td.png" },
  { key: 'temperatureCelsius', label: 'Suhu (°C)', icon: "https://simrs-ui.lingkarhub.com/assets/img/icons/temperature.png", },
  { key: 'pulsePerMinute', label: 'Nadi (/menit)', icon: "https://simrs-ui.lingkarhub.com/assets/img/icons/nadi.png" },
  { key: 'respiratoryRatePerMinute', label: 'RR (/menit)', icon: "https://simrs-ui.lingkarhub.com/assets/img/icons/rr.png" },
  { key: 'oxygenSaturationPercent', label: 'SpO₂ (%)', icon: "https://simrs-ui.lingkarhub.com/assets/img/icons/spo2.png" },
] as const;


function formatVitalDate(date: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(`${date}T00:00:00`));
}

function formatHistoryDate(date: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`));
}
</script>

<template>
  <div>
    <div ref="dashboardLayout" :style="{ marginBottom: `${scaleOverflow}px` }"
      class="origin-top-left grid w-[83.333333%] grid-cols-1 gap-2 bg-[#f4f8f7] p-2 font-[Arial,Helvetica,sans-serif] text-[11px] text-[#666875] scale-[1.2] md:grid-cols-12 pt-5 pl-5">
      <DoctorPatientQueue class="md:col-span-3" :is-detail="true" :is-medicine="false" />

      <main class="flex min-w-0 flex-col gap-2 md:col-span-9" v-if="patient">
        <nav class="flex min-h-7.25 items-stretch overflow-x-auto rounded-[5px] bg-[#27a590]" aria-label="Menu pasien">
          <button v-for="tab in tabs" :key="tab"
            class="flex shrink-0 items-center gap-1.5 px-2.5 text-[10px] text-[#eafffc]"
            :class="{ 'bg-[#218f80] font-bold': selectedTab === tab }" type="button" @click="selectTab(tab)">
            <svg v-if="tab === 'Rencana Penunjang'" class="h-3.25 w-3.25 stroke-current" viewBox="0 0 20 20" fill="none"
              stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 9.5 10 4l6 5.5v6a1 1 0 0 1-1 1h-3v-5H8v5H5a1 1 0 0 1-1-1z" />
            </svg>
            {{ tab }}
          </button>
        </nav>

        <PatientSummaryCard :is-detail="true" :patient="getPatientSummary(patient)"/>

        <section class="overflow-hidden rounded-[5px] bg-white shadow-[0_1px_5px_#152d2818]">
          <button
            class="flex min-h-7.75 w-full cursor-pointer items-center justify-between bg-[#e5f4f1] px-2.75 text-left text-[11px] font-bold text-[#00a28e]"
            type="button" :aria-expanded="historyExpanded" @click="historyExpanded = !historyExpanded">
            <span class="inline-flex items-center gap-1">
              <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0">
                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                  <path d="M12 8v4l2 2"></path>
                  <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"></path>
                </g>
              </svg>
              <span>Riwayat Keluhan dan Diagnosis</span>
              <small class="text-[9px] font-normal text-[#666875]">(Klik untuk menampilkan)</small>
            </span>
            <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0 transition-transform"
              :class="{ 'rotate-90': historyExpanded }" fill="none" aria-hidden="true">
              <path d="m9 18 6-6-6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                stroke-width="2" />
            </svg>
          </button>
          <div v-if="historyExpanded" class="overflow-x-auto p-1.5">
            <table class="w-full min-w-155 border-collapse text-left text-[9px]">
              <thead class="text-[#687385]">
                <tr>
                  <th class="px-2 py-1.5 text-center font-medium">Tanggal Reservasi</th>
                  <th class="px-2 py-1.5 text-center font-medium">No. Reservasi</th>
                  <th class="px-2 py-1.5 text-center font-medium">Keluhan</th>
                  <th class="px-2 py-1.5 text-center font-medium">Diagnosis</th>
                  <th class="px-2 py-1.5 text-center font-medium">Poli</th>
                  <th class="px-2 py-1.5 text-center font-medium">Nama Dokter</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(history, index) in patient.complaintAndDiagnosisHistory"
                  :key="`${history.reservationNumber}-${index}`" class="text-center text-[#65777a]"
                  :class="index % 2 === 0 ? 'bg-[#d5f7ec]' : 'bg-white'">
                  <td class="px-2 py-1.25">{{ history.reservationDate }}</td>
                  <td class="px-2 py-1.25">{{ history.reservationNumber }}</td>
                  <td class="px-2 py-1.25">{{ history.complaint }}</td>
                  <td class="px-2 py-1.25">{{ history.diagnosis }}</td>
                  <td class="px-2 py-1.25">{{ history.clinic }}</td>
                  <td class="px-2 py-1.25">{{ history.doctorName }}</td>
                </tr>
              </tbody>
            </table>
            <div class="flex justify-end px-2 pt-2">
              <button class="cursor-pointer text-[#687385] underline" type="button">Lihat Semua →</button>
            </div>
          </div>
        </section>

        <div class="grid grid-cols-1 items-stretch gap-1.75 sm:grid-cols-2 lg:grid-cols-3">
          <DashboardPanel title="TTV" icon="vitals">
            <div v-if="patient.vitalSigns.length" class="overflow-x-auto">
              <div
                class="grid min-w-55 grid-cols-[minmax(0,1.35fr)_repeat(2,minmax(0,1fr))] items-center gap-1 pb-1 text-center text-[9px] font-medium leading-tight text-[#70717b]"
                :style="{ gridTemplateColumns: `minmax(0,1.35fr) repeat(${patient.vitalSigns.length}, minmax(0,1fr))` }">
                <span></span>
                <span v-for="vital in patient.vitalSigns" :key="vital.date" :aria-label="vital.date"
                  :title="vital.date">
                  {{ formatVitalDate(vital.date) }}
                </span>
              </div>
              <div v-for="metric in vitalMetrics" :key="metric.key"
                class="mb-1 grid min-h-7 min-w-55 grid-cols-[minmax(0,1.35fr)_repeat(2,minmax(0,1fr))] items-center gap-1 rounded-[3px] bg-[#d6f8ed] px-1.5 text-center text-[10px] tabular-nums text-[#526c68]"
                :style="{ gridTemplateColumns: `minmax(0,1.35fr) repeat(${patient.vitalSigns.length}, minmax(0,1fr))` }">
                <span class="flex min-w-0 items-center gap-1 text-left font-medium text-[#687b78]">
                  <img :src="metric.icon" alt="" class="h-4 w-4 shrink-0 object-contain">
                  <span class="truncate" :title="metric.label">{{ metric.label }}</span>
                </span>
                <span v-for="vital in patient.vitalSigns" :key="vital.date" class="whitespace-nowrap">
                  {{ vital[metric.key] }}
                </span>
              </div>
            </div>
            <p v-else class="m-0 py-3 text-center text-[10px] text-[#89909e]">Belum ada data TTV.</p>
          </DashboardPanel>

          <DashboardPanel title="Riwayat Penunjang" icon="lab">
            <div v-if="patient.supportingHistory.length" class="max-h-56 w-full max-w-[320px] overflow-y-auto pr-1">
              <div v-if="latestSupportingHistory" class="mb-2 grid grid-cols-2 gap-2 text-[10px] leading-tight">
                <div class="min-w-0">
                  <h3 class="m-0 mb-1 font-semibold text-[#00b979]">Tanggal</h3>
                  <p class="m-0 text-[#687385]">{{ formatHistoryDate(latestSupportingHistory.date) }}</p>
                  <p class="m-0 text-[#89909e]">{{ latestSupportingHistory.code }}</p>
                </div>
                <div class="min-w-0">
                  <h3 class="m-0 mb-1 font-semibold text-[#00b979]">Dokter Perujuk</h3>
                  <p class="m-0 wrap-break-word text-[#687385]">{{ patient.supportingReferringDoctor }}</p>
                </div>
              </div>
              <article v-for="riwayat in patient.supportingHistory" :key="riwayat.code"
                class="mb-1 rounded-xs bg-[#d5f7ec] px-1.25 py-1.5 text-[10px] leading-snug text-[#65777a] last:mb-0">
                <h3 class="m-0 font-medium text-[#687385]">{{ riwayat.category }}</h3>
                <p v-if="riwayat.detail" class="m-0 wrap-break-word">{{ riwayat.detail }}</p>
                <p v-if="riwayat.status === 'Kritis'" class="m-0 font-medium text-[#ff4d5a]">Kritis</p>
              </article>
            </div>
            <p v-else class="m-0 py-3 text-center text-[10px] text-[#89909e]">Belum ada riwayat penunjang.</p>
          </DashboardPanel>

          <DashboardPanel title="Resep Terakhir yang Diberikan" icon="prescription">
            <div class="mb-1 grid grid-cols-[1fr_1.3fr] gap-0.75 text-[10px] text-[#009f8c]">
              <span class="font-bold">Tanggal</span><span class="font-bold">Nama Dokter</span>
            </div>
            <div class="mb-1.25 grid grid-cols-[1fr_1.3fr] gap-0.75 text-[10px] leading-normal text-[#009f8c]">
              <strong class="font-normal">{{ formatDate(patient.lastPrescription.date) }}</strong>
              <strong class="font-normal">
                {{ patient.lastPrescription.doctorName }}
              </strong>
              <span class="col-span-full">{{ patient.lastPrescription.code }}</span><span
                class="font-bold">Diagnosis</span><span class="font-bold">Asal Resep</span>
              <span>{{ patient.lastPrescription.diagnosis }}</span><span>{{ patient.lastPrescription.prescriptionSource }}</span>
            </div>
            <div v-if="patient.lastPrescription.medicines.length" class="space-y-1">
              <article v-for="(medicine, index) in patient.lastPrescription.medicines"
                :key="`${medicine.name}-${index}`"
                class="rounded-[3px] bg-[#d5f7ec] px-1.5 py-1 text-[10px] leading-snug text-[#617278]">
                <span class="font-medium">{{ medicine.type }} · {{ medicine.quantity }} · {{ medicine.frequency }}</span>
                <h3 class="m-0 font-semibold text-[#526c68]">{{ medicine.name }}</h3>
                <p class="m-0 mt-0.5 wrap-break-word">
                  {{ medicine.stock || 'Stok tidak tersedia' }} · {{ medicine.price }} · {{ medicine.notes }}
                </p>
              </article>
            </div>
            <p v-else class="m-0 py-3 text-center text-[10px] text-[#89909e]">Tidak ada obat pada resep ini.</p>
          </DashboardPanel>

          <DashboardPanel title="IMT (Indeks Massa Tubuh)" icon="body">
            <div class="grid min-h-43.25 grid-cols-[1fr_1.1fr_1fr] items-center gap-0.75">
              <div class="flex flex-col text-[11px] text-[#66747a]">
                <strong class="mt-1.75 text-[10px] text-[#009f8d]">Tinggi
                  Badan</strong><span>{{ patient.bmi.heightCm }}cm</span>
                <strong class="mt-1.75 text-[10px] text-[#009f8d]">Berat
                  Badan</strong><span>{{ patient.bmi.weightKg }}kg</span>
              </div>
              <img src="../assets/bmi.png" alt="">
              <div class="flex flex-col text-[11px] text-[#66747a]">
                <strong class="mt-1.75 text-[10px] text-[#009f8d]">IMT</strong><span>kg/m2</span>
                <strong class="mt-1.75 text-[10px] text-[#009f8d]">BB
                  Ideal</strong><span>{{ patient.bmi.idealWeightKg }}kg</span>
                <strong class="mt-1.75 text-[10px] text-[#009f8d]">% BB
                  ideal</strong><span>{{ patient.bmi.idealWeightPercentage }}</span>
              </div>
            </div>
          </DashboardPanel>

          <DashboardPanel title="Riwayat Tindakan Kedokteran" icon="procedure">
            <div v-if="patient.medicalProcedureHistory.length" class="space-y-1">
              <article v-for="procedure in patient.medicalProcedureHistory"
                :key="`${procedure.date}-${procedure.procedureName}`"
                class="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)_minmax(0,1.2fr)] gap-1 rounded-[3px] bg-[#d5f7ec] px-1.5 py-1.25 text-[9px] leading-snug text-[#65777a]">
                <div class="min-w-0">
                  <h3 class="m-0 mb-0.5 font-semibold text-[#009f8c]">Tanggal</h3>
                  <time :datetime="procedure.date" class="block">{{ formatDate(procedure.date) }}</time>
                </div>
                <div class="min-w-0">
                  <h3 class="m-0 mb-0.5 font-semibold text-[#009f8c]">Tindakan</h3>
                  <p class="m-0 break-words font-medium">{{ procedure.procedureName }}</p>
                </div>
                <div class="min-w-0">
                  <h3 class="m-0 mb-0.5 font-semibold text-[#009f8c]">Pelaksana</h3>
                  <p class="m-0 break-words">{{ procedure.performedBy }}</p>
                </div>
              </article>
            </div>
            <p v-else class="m-0 py-3 text-center text-[10px] text-[#89909e]">Belum ada riwayat tindakan.</p>
          </DashboardPanel>

          <DashboardPanel title="Riwayat GDA" icon="glucose">
            <div class="mb-1 grid grid-cols-2 gap-0.75 text-center text-[10px] text-[#009f8c]">
              <span>Tanggal Reservasi</span><span>Hasil GDA</span>
            </div>
            <div v-for="gdaHistory in patient.gdaHistory"
              class="grid min-h-5.75 grid-cols-2 items-center bg-[#d5f7ec] text-center text-[11px] text-[#65777a]">
              <span>{{ gdaHistory.date }}</span><span>{{ gdaHistory.gdaResult }}</span>
            </div>
          </DashboardPanel>
        </div>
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

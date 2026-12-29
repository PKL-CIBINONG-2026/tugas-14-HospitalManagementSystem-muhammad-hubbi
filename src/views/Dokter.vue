<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import DashboardPanel from '../components/dokter/DashboardPanel.vue';
import DoctorPatientQueue from '../components/base/PatientQueue.vue';
import PatientSummaryCard from '../components/base/PatientSummaryCard.vue';
import { prescriptions, procedures, tabs, vitals } from '../constants/patients';

const selectedTab = ref('Rencana Penunjang');
const historyExpanded = ref(false);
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

function selectTab(tab: string): void {
  selectedTab.value = tab;
}
</script>

<template>
  <div>
    <div
      ref="dashboardLayout"
      :style="{ marginBottom: `${scaleOverflow}px` }"
      class="origin-top-left grid w-[83.333333%] grid-cols-1 gap-2 bg-[#f4f8f7] p-2 font-[Arial,Helvetica,sans-serif] text-[11px] text-[#666875] scale-[1.2] md:grid-cols-12 pt-5 pl-5">
      <DoctorPatientQueue class="md:col-span-3" :is-detail="true" :is-medicine="false"/>

      <main class="flex min-w-0 flex-col gap-2 md:col-span-9">
      <nav class="flex min-h-7.25 items-stretch overflow-x-auto rounded-[5px] bg-[#27a590]" aria-label="Menu pasien">
        <button v-for="tab in tabs" :key="tab"
          class="flex shrink-0 items-center gap-1.5 px-2.5 text-[10px] text-[#eafffc]"
          :class="{ 'bg-[#218f80] font-bold': selectedTab === tab }" type="button" @click="selectTab(tab)">
          <svg v-if="tab === 'Rencana Penunjang'" class="h-3.25 w-3.25 stroke-current" viewBox="0 0 20 20"
            fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 9.5 10 4l6 5.5v6a1 1 0 0 1-1 1h-3v-5H8v5H5a1 1 0 0 1-1-1z" />
          </svg>
          {{ tab }}
        </button>
      </nav>

      <PatientSummaryCard :is-detail="true"/>
      <button
        class="flex min-h-7.75 items-center justify-between rounded-[5px] bg-[#e5f4f1] px-2.75 text-left text-[11px] font-bold text-[#00a28e]"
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
      </button>
      <div v-if="historyExpanded" class="rounded bg-white p-2.25 text-[13.2px] text-[#666875]">
        <strong>Diagnosis:</strong> Pemeriksaan lanjutan - <strong>Keluhan:</strong> kontrol rutin.
      </div>

      <div class="grid grid-cols-1 items-stretch gap-1.75 sm:grid-cols-2 lg:grid-cols-3">
        <DashboardPanel title="TTV" icon="vitals">
          <div
            class="grid min-h-6.25 grid-cols-[minmax(85px,1.3fr)_1fr_1fr] items-center gap-0.75 text-center text-[10px] text-[#70717b]">
            <span></span><span>10 Jun 2024</span><span>24 Jul 2024</span>
          </div>
          <div v-for="vital in vitals" :key="vital.name"
            class="mb-0.75 grid min-h-6.5 grid-cols-[minmax(85px,1.3fr)_1fr_1fr] items-center gap-0.75 rounded-xs bg-[#d6f8ed] px-1.25 text-center text-[11px] text-[#5e7272]">
            <span class="flex items-center gap-1.25 text-left"><b
                class="text-[15px] text-[#ff5a77]"><img :src="vital.icon" alt="" class="h-5 w-atuo"></b>{{ vital.name }}</span>
            <span>{{ vital.previous }}</span>
            <span>{{ vital.latest }}</span>
          </div>
        </DashboardPanel>

        <DashboardPanel title="Riwayat Penunjang" icon="lab">
          <div class="mb-1 grid grid-cols-[1fr_1.3fr] gap-0.75 text-[10px] text-[#009f8c]">
            <span>Tanggal</span><span>Dokter Penunjuk</span>
          </div>
          <article v-for="index in 3" :key="index"
            class="mb-1 grid grid-cols-[1fr_1.3fr] gap-x-1.25 gap-y-0.5 bg-[#d5f7ec] p-1.25 text-[10px] text-[#65777a]">
            <strong class="font-medium text-[#009e8c]">27 Jul 2024</strong><strong
              class="font-medium text-[#009e8c]">dr. Farha Inesari, Sp.OG</strong>
            <span class="col-span-full">RG4008</span>
            <p class="col-span-full m-0">
              Hematologi<br>Darah Lengkap (Hb, Leukosit, eritrosit, Ht, trombosit,Diff, LED)
              <b v-if="index === 2" class="text-[#ff4d5a]">Kritis</b>
            </p>
          </article>
        </DashboardPanel>

        <DashboardPanel title="Resep Terakhir yang Diberikan" icon="prescription">
          <div class="mb-1 grid grid-cols-[1fr_1.3fr] gap-0.75 text-[10px] text-[#009f8c]">
            <span>Tanggal</span><span>Nama Dokter</span>
          </div>
          <div class="mb-1.25 grid grid-cols-[1fr_1.3fr] gap-0.75 text-[10px] leading-normal text-[#009f8c]">
            <strong class="font-normal">27 Jul 2024</strong><strong class="font-normal">dr. Farha Inesari,
              Sp.OG</strong>
            <span class="col-span-full">RG4008</span><span>Diagnosis</span><span>Asal Resep</span>
            <span>Depresi</span><span>Poliklinik</span>
          </div>
          <div v-for="(prescription, index) in prescriptions" :key="`${prescription.medicine}-${index}`"
            class="mb-0.75 flex min-h-6 items-center justify-between gap-1 bg-[#d5f7ec] px-1.25 text-[11px] text-[#617278]">
            <span>{{ prescription.medicine }}</span><span>{{ prescription.amount }}</span>
          </div>
        </DashboardPanel>

        <DashboardPanel title="IMT (Indeks Massa Tubuh)" icon="body">
          <div class="grid min-h-43.25 grid-cols-[1fr_1.1fr_1fr] items-center gap-0.75">
            <div class="flex flex-col text-[11px] text-[#66747a]">
              <strong class="mt-1.75 text-[10px] text-[#009f8d]">Tinggi Badan</strong><span>158cm</span>
              <strong class="mt-1.75 text-[10px] text-[#009f8d]">Berat Badan</strong><span>85kg</span>
            </div>
            <img src="../assets/bmi.png" alt="">
            <div class="flex flex-col text-[11px] text-[#66747a]">
              <strong class="mt-1.75 text-[10px] text-[#009f8d]">IMT</strong><span>kg/m2</span>
              <strong class="mt-1.75 text-[10px] text-[#009f8d]">BB Ideal</strong><span>85kg</span>
              <strong class="mt-1.75 text-[10px] text-[#009f8d]">% BB ideal</strong><span>30</span>
            </div>
          </div>
        </DashboardPanel>

        <DashboardPanel title="Riwayat Tindakan Kedokteran" icon="procedure">
          <div class="mb-1 grid grid-cols-3 gap-1 text-[10px] text-[#009f8c]">
            <span>Tanggal Tindakan</span><span>Nama Tindakan</span><span>Pelaksana</span>
          </div>
          <div v-for="procedure in procedures" :key="procedure.action"
            class="mb-0.75 grid min-h-5.5 grid-cols-3 items-center gap-1 bg-[#d5f7ec] px-1 text-[10px] text-[#65777a]">
            <span>{{ procedure.date }}</span><span>{{ procedure.action }}</span><span>{{ procedure.executor }}</span>
          </div>
        </DashboardPanel>

        <DashboardPanel title="Riwayat GDA" icon="glucose">
          <div class="mb-1 grid grid-cols-2 gap-0.75 text-center text-[10px] text-[#009f8c]">
            <span>Tanggal Reservasi</span><span>Hasil GDA</span>
          </div>
          <div class="grid min-h-5.75 grid-cols-2 items-center bg-[#d5f7ec] text-center text-[11px] text-[#65777a]">
            <span>24 Jul 2024</span><span>100-200 mg/dL.</span>
          </div>
        </DashboardPanel>
      </div>
      </main>
    </div>

    <footer class="bg-white px-5 py-4 text-sm text-[#687385]">
      © 2026 SIMRS - Lingkar Sembilan Titian Media
    </footer>
  </div>
</template>

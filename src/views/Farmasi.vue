<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import DoctorPatientQueue from '../components/base/PatientQueue.vue';
import PatientSummaryCard from '../components/base/PatientSummaryCard.vue';
import { useRoute } from 'vue-router';
import { getPatientSummary, patientsData } from '../constants/patient-data';
import Footer from '../components/base/Footer.vue';
import notFoundSvg from '../assets/404 Error-amico.svg';

const dashboardLayout = ref<HTMLElement | null>(null);
const scaleOverflow = ref(0);
const isDiagnosisOpen = ref(false);
const isSaveMenuOpen = ref(false);
let dashboardResizeObserver: ResizeObserver | undefined;
const route = useRoute();
const patient = computed(
  () => patientsData.find(
    (patient) => patient.medicalRecordNumber === route.params.id
  )
);



const prescriptionTotal = computed(() => {
  const total = patient.value?.lastPrescription.medicines.reduce(
    (sum, medicine) => sum + Number(medicine.price.replace(/[^\d]/g, '')),
    0,
  ) ?? 0;

  return `Rp${total.toLocaleString('id-ID')}`;
});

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
      <DoctorPatientQueue class="md:col-span-3" :is-use-tab="true" />

      <main class="flex min-w-0 flex-col gap-2 md:col-span-9" v-if="patient">
        <div class="flex flex-row items-center gap-2 text-[1rem]">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M0 0h24v24H0z" fill="none" />
            <path fill="none" stroke="#0e9f02" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="m11 5l-7 7l7 7m-7-7h16" />
          </svg>
          <p>Informasi Reservasi</p>
          <div class="text-[0.7em]">
            &#9679;
            <span class="text-green-700">Daftar Reservasi</span>
            / RG0812
          </div>
        </div>

        <PatientSummaryCard :is-detail="true" :patient="getPatientSummary(patient)" :is-call="true" />

        <div class="shadow-[0_1px_5px_#152d2818]">
          <div class="flex flex-row items-center justify-between gap-3 rounded-t-[0.7em] bg-[#009b8925] px-3 py-2">
            <div class="flex flex-row items-center gap-2 text-xs text-[#10957f]">
              <div class="flex flex-row items-center gap-2">
                <svg viewBox="0 0 24 24" width="1.2em" height="1.2em" class="ti">
                  <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="2" d="M6 19V3h4.5a4.5 4.5 0 1 1 0 9H6m13 9l-9-9m3 9l6-6"></path>
                </svg>
                <p>Peresepan Obat</p>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="bg-[#10957F] pt-1 pb-1 pr-2 pl-2 text-[0.9em] text-white rounded-[0.5em]">Obat Jadi</span>
                <span class="bg-[#FE9F43] pt-1 pb-1 pr-2 pl-2 text-[0.9em] text-white rounded-[0.5em]">Draf</span>
              </div>
            </div>
            <p class="shrink-0 text-right text-[#89909e]">Draf disimpan pada 12 Jun 2025 12:12</p>
          </div>
          <div class="rounded-b-[0.7em] bg-white">
            <section
              class="mx-2 mt-2 overflow-hidden rounded-t-[5px] border border-[#e5e7eb] bg-white shadow-[0_1px_5px_#152d2818]">
              <button
                class="flex w-full items-center justify-between bg-[#ececef] px-5 py-3 text-left text-[11px] font-semibold text-[#687385]"
                type="button" :aria-expanded="isDiagnosisOpen" @click="isDiagnosisOpen = !isDiagnosisOpen">
                <span>DIAGNOSIS PASIEN <span class="ml-1 font-normal">(KLIK UNTUK MELIHAT)</span></span>
                <svg class="h-4 w-4 transition-transform" :class="{ 'rotate-90': isDiagnosisOpen }" viewBox="0 0 24 24"
                  fill="none" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="2" />
                </svg>
              </button>
              <div v-if="isDiagnosisOpen" class="grid grid-cols-1 md:grid-cols-2">
                <div class="border-b border-[#e5e7eb] md:border-r">
                  <h2 class="border-b-2 border-[#12c878] bg-[#d3faec] px-5 py-3.5 font-medium text-[#596579]">ICD-10
                  </h2>
                  <ul class="list-disc space-y-1 px-8 py-3.5 text-[12px] text-[#364152]">
                    <li v-for="diagnosis in patient.prescriptionDraft.diagnosis.icd10"
                      :key="`${diagnosis.code}-${diagnosis.name}`">
                      {{ diagnosis.name }} <strong>[{{ diagnosis.code }}]</strong>
                    </li>
                  </ul>
                </div>
                <div>
                  <h2 class="border-b-2 border-[#12c878] bg-[#d3faec] px-5 py-3.5 font-medium text-[#596579]">DIAGNOSIS
                    LAINNYA</h2>
                  <ul v-if="patient.prescriptionDraft.diagnosis.otherDiagnoses.length"
                    class="list-disc space-y-1 px-8 py-3.5 text-[12px] text-[#364152]">
                    <li v-for="diagnosis in patient.prescriptionDraft.diagnosis.otherDiagnoses" :key="diagnosis">
                      {{ diagnosis }}
                    </li>
                  </ul>
                  <p v-else class="px-5 py-3.5 text-[12px] text-[#364152]">-</p>
                </div>
              </div>
            </section>

            <section
              class="grid grid-cols-1 gap-3 border-b border-[#e5e7eb] px-2 py-3 text-[11px] md:grid-cols-12 md:gap-2">
              <div class="md:col-span-2">
                <h2 class="font-medium text-[#89909e]">ALERGI PASIEN</h2>
                <a href="#" class="text-[#ff4d5a] underline" @click.prevent>Lihat Alergi Pasien</a>
              </div>
              <div class="md:col-span-4">
                <h2 class="font-medium text-[#89909e]">DOKTER</h2>
                <p>{{ patient.lastPrescription.doctorName }}</p>
                <a class="inline-flex items-center gap-1 text-[#10957f] no-underline"
                  :href="`tel:${patient.lastPrescription.doctorPhone}`">
                  <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z"
                      stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                  </svg>
                  {{ patient.lastPrescription.doctorPhone }}
                </a>
              </div>
              <div class="md:col-span-6">
                <h2 class="font-medium text-[#89909e]">CATATAN RESEP (DARI DOKTER)</h2>
                <p>mohon hubungi bila ada obat yang tidak tersedia</p>
              </div>
            </section>

            <section class="bg-white">
              <div class="flex flex-wrap items-center justify-between gap-2 px-2 py-2">
                <h2 class="font-semibold text-[#596579]">Resep Obat</h2>
                <div class="flex items-center gap-2">
                  <div class="relative">
                    <button
                      class="inline-flex items-center gap-2 rounded-md bg-[#1fc568] px-4 py-2 font-semibold text-white shadow-sm hover:bg-[#19ad5a]"
                      type="button" :aria-expanded="isSaveMenuOpen" @click="isSaveMenuOpen = !isSaveMenuOpen">
                      Simpan
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                          stroke-width="2" />
                      </svg>
                    </button>
                    <div v-if="isSaveMenuOpen"
                      class="absolute right-0 z-10 mt-1 min-w-36 rounded border border-[#e5e7eb] bg-white py-1 shadow-lg">
                      <button class="w-full px-3 py-2 text-left hover:bg-[#f4f8f7]" type="button"
                        @click="isSaveMenuOpen = false">Simpan draf</button>
                      <button class="w-full px-3 py-2 text-left hover:bg-[#f4f8f7]" type="button"
                        @click="isSaveMenuOpen = false">Simpan resep</button>
                    </div>
                  </div>
                  <button class="rounded-md bg-[#d9efed] px-4 py-2 font-semibold text-[#10957f]"
                    type="button">Ubah</button>
                  <button class="grid h-9 w-9 place-items-center rounded-md border border-[#10957f] text-[#10957f]"
                    type="button" aria-label="Opsi resep">
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <circle cx="12" cy="5" r="1.7" />
                      <circle cx="12" cy="12" r="1.7" />
                      <circle cx="12" cy="19" r="1.7" />
                    </svg>
                  </button>
                </div>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full min-w-[700px] table-fixed border-collapse text-left text-[11px]">
                  <thead class="bg-[#d3faec] text-[#687385]">
                    <tr class="border-b-2 border-[#12c878]">
                      <th class="w-[7%] border-r border-[#d6e9e3] px-4 py-4 text-center font-medium">AKSI</th>
                      <th class="w-[32%] border-r border-[#d6e9e3] px-4 py-4 font-medium">NAMA</th>
                      <th class="w-[15%] border-r border-[#d6e9e3] px-4 py-4 font-medium">JUMLAH</th>
                      <th class="w-[15%] border-r border-[#d6e9e3] px-4 py-4 font-medium">HARGA JUAL</th>
                      <th class="w-[12%] border-r border-[#d6e9e3] px-4 py-4 font-medium">FREKUENSI</th>
                      <th class="w-[19%] px-4 py-4 font-medium">KETERANGAN</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="medicine in patient.lastPrescription.medicines" :key="medicine.name"
                      class="border-b border-[#e5e7eb] text-[#364152]">
                      <td class="border-r border-[#e5e7eb] px-4 py-3 text-center">
                        <button
                          class="grid h-8 w-8 place-items-center rounded border border-[#5eafff] bg-[#e7f4ff] text-[#399bfa]"
                          type="button" :aria-label="`Cetak ${medicine.name}`">
                          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path
                              d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z"
                              stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
                            <path d="M18 12h.01" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
                          </svg>
                        </button>
                      </td>
                      <td class="border-r border-[#e5e7eb] px-4 py-2.5">
                        <span class="block text-[#89909e]">{{ medicine.type }}</span>
                        <a v-if="medicine.type === 'Racikan'" href="#" class="font-medium text-[#10957f] underline"
                          @click.prevent>{{ medicine.name }}</a>
                        <span v-else>{{ medicine.name }}</span>
                      </td>
                      <td class="border-r border-[#e5e7eb] px-4 py-2.5">
                        <span class="block">{{ medicine.quantity }}</span>
                        <a v-if="medicine.stock" href="#" class="text-[#10957f] underline"
                          @click.prevent>{{ medicine.stock }}</a>
                        <a v-else href="#" class="text-[#10957f] underline" @click.prevent>Lihat Detail</a>
                      </td>
                      <td class="border-r border-[#e5e7eb] px-4 py-2.5">{{ medicine.price }}</td>
                      <td class="border-r border-[#e5e7eb] px-4 py-2.5">{{ medicine.frequency }}</td>
                      <td class="px-4 py-2.5">{{ medicine.notes }}</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr class="font-semibold text-[#364152]">
                      <td colspan="3" class="border-r border-[#e5e7eb] px-4 py-3 text-right">Total</td>
                      <td class="px-4 py-3">{{ prescriptionTotal }}</td>
                      <td colspan="2"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>
          </div>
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

    <Footer />
  </div>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import DoctorPatientQueue from '../components/base/PatientQueue.vue';
import PatientSummaryCard from '../components/base/PatientSummaryCard.vue';
import { getPatientSummary, patientsData } from '../constants/patient-data';
import NavTab from '../components/base/NavTab.vue';
import Footer from '../components/base/Footer.vue';
import notFoundSvg from '../assets/404 Error-amico.svg';

type AllergyKind = '' | 'Obat' | 'Makanan' | 'Udara' | 'Lainnya';
type SectionName = 'subjective' | 'objective' | 'assessment' | 'planning';

const route = useRoute();
const dashboardLayout = ref<HTMLElement | null>(null);
const scaleOverflow = ref(0);
let dashboardResizeObserver: ResizeObserver | undefined;
const patient = computed(
  () => patientsData.find((item) => item.medicalRecordNumber === route.params.id) ?? patientsData[0],
);
const sections = ref<Record<SectionName, boolean>>({
  subjective: true,
  objective: false,
  assessment: false,
  planning: false,
});
const showNurseAssessment = ref(false);
const chiefComplaint = ref('');
const medicalHistory = ref('');
const doctorNotes = ref('');
const hasAllergy = ref<'yes' | 'no'>('no');
const allergies = ref<{ kind: AllergyKind; information: string }[]>([
  { kind: '', information: '' },
]);
const hasMedication = ref<'yes' | 'no'>('no');
const medicationNotes = ref('');
const generalCondition = ref('');
const physicalExamNotes = ref('');
const firstVitals = ref({
  systolic: '',
  diastolic: '',
  pulse: '',
  glucose: '',
  respiration: '',
  spo2: '',
  temperature: '',
  weight: '',
  height: '',
  headCircumference: '',
  bmi: '',
  awareness: '',
});
const secondVitals = ref({
  systolic: '',
  diastolic: '',
  pulse: '',
  glucose: '',
  respiration: '',
  spo2: '',
  temperature: '',
  weight: '',
  height: '',
  headCircumference: '',
  awareness: '',
  uricAcid: '',
  cholesterol: '',
});
const generalConditionExpanded = ref(false);
const localAnatomies = ref<{ anatomy: string; note: string }[]>([]);
const assessment = ref('');
const plan = ref('');
const savedMessage = ref('');

const jnc7Classification = computed(() => {
  const systolic = Number(secondVitals.value.systolic);
  const diastolic = Number(secondVitals.value.diastolic);
  if (!systolic && !diastolic) return '';
  if (systolic >= 180 || diastolic >= 110) return 'Hypertensive Crisis';
  if (systolic >= 160 || diastolic >= 100) return 'Stage 2 Hypertension';
  if (systolic >= 140 || diastolic >= 90) return 'Stage 1 Hypertension';
  if (systolic >= 120 || diastolic >= 80) return 'Prehypertension';
  return 'Normal';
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

function toggleSection(section: SectionName): void {
  sections.value[section] = !sections.value[section];
}

function addAllergy(): void {
  allergies.value.push({ kind: '', information: '' });
}

function removeAllergy(index: number): void {
  allergies.value.splice(index, 1);
}

function addLocalAnatomy(): void {
  localAnatomies.value.push({ anatomy: '', note: '' });
}

function removeLocalAnatomy(index: number): void {
  localAnatomies.value.splice(index, 1);
}

function saveAssessment(): void {
  if (!chiefComplaint.value.trim()) {
    savedMessage.value = 'Keluhan Utama wajib diisi sebelum menyimpan.';
    return;
  }

  savedMessage.value = 'Kajian pasien berhasil disimpan.';
}

function resetAssessment(): void {
  chiefComplaint.value = '';
  medicalHistory.value = '';
  doctorNotes.value = '';
  hasAllergy.value = 'no';
  allergies.value = [{ kind: '', information: '' }];
  hasMedication.value = 'no';
  medicationNotes.value = '';
  generalCondition.value = '';
  physicalExamNotes.value = '';
  firstVitals.value = {
    systolic: '',
    diastolic: '',
    pulse: '',
    glucose: '',
    respiration: '',
    spo2: '',
    temperature: '',
    weight: '',
    height: '',
    headCircumference: '',
    bmi: '',
    awareness: '',
  };
  secondVitals.value = {
    systolic: '',
    diastolic: '',
    pulse: '',
    glucose: '',
    respiration: '',
    spo2: '',
    temperature: '',
    weight: '',
    height: '',
    headCircumference: '',
    awareness: '',
    uricAcid: '',
    cholesterol: '',
  };
  generalConditionExpanded.value = false;
  localAnatomies.value = [];
  assessment.value = '';
  plan.value = '';
  savedMessage.value = '';
}
</script>

<template>
  <div>
    <div ref="dashboardLayout" :style="{ marginBottom: `${scaleOverflow}px` }"
      class="origin-top-left grid w-[83.333333%] gap-2 bg-[#f4f8f7] p-2 pt-5 pl-5 font-[Arial,Helvetica,sans-serif] text-[11px] text-[#666875] scale-[1.2] md:grid-cols-12">
      <DoctorPatientQueue class="md:col-span-3" :is-detail="true" :is-medicine="false"
        :initial-patient-id="patientsData[0].medicalRecordNumber" />

      <main v-if="patient" class="flex min-w-0 flex-col gap-2 md:col-span-9">
        <NavTab />
        <div class="-mx-1 bg-[#f4f8f7] px-1 py-1">
          <PatientSummaryCard :is-detail="true" :is-call="false" :patient="getPatientSummary(patient)"
            @view-nurse-assessment="showNurseAssessment = !showNurseAssessment" />
        </div>

        <section v-if="showNurseAssessment" class="rounded-[5px] bg-white p-3 shadow-[0_1px_5px_#152d2818]">
          <h2 class="m-0 text-[11px] font-semibold text-[#159b8a]">Kajian Perawat</h2>
          <p class="mb-0 mt-2 text-[10px] text-[#777782]">
            Belum ada kajian perawat yang tersimpan untuk pasien ini.
          </p>
        </section>

        <section class="overflow-hidden rounded-[5px] bg-white shadow-[0_1px_5px_#152d2818]">
          <h1 class="m-0 border-b border-[#edf0ef] px-3 py-3 text-[12px] font-semibold text-[#596579]">
            Pemeriksaan Pasien
          </h1>

          <div class="space-y-1 p-1">
            <section class="overflow-hidden rounded-[5px] border border-[#edf0ef]">
              <button class="flex min-h-10 w-full items-center gap-2 px-3 text-left" type="button"
                :aria-expanded="sections.subjective" @click="toggleSection('subjective')">
                <span
                  class="grid h-7 w-7 place-items-center rounded-full border border-[#17b49e] bg-[#e7f7f3] text-[13px] text-[#596579]">S</span>
                <span class="font-semibold text-[#596579]">SUBJECTIVE</span>
                <svg class="ml-auto h-4 w-4 transition-transform" :class="{ 'rotate-180': sections.subjective }"
                  viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m5 7 5 5 5-5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="1.6" />
                </svg>
              </button>

              <div v-if="sections.subjective" class="grid grid-cols-1 gap-x-1.5 gap-y-2.5 px-3 pb-3 md:grid-cols-3">
                <label class="block text-[10px] text-[#596579]">
                  Keluhan Utama <span class="text-[#ff4d5a]">*</span>
                  <textarea v-model="chiefComplaint" required
                    class="mt-1 h-16 w-full rounded border border-[#d7d9de] p-2 text-[11px] outline-none focus:border-[#18b39d]" />
                  <span class="mt-1 flex gap-1">
                    <button class="grid h-6 w-6 place-items-center rounded-full bg-[#ff4d5a] text-white" type="button"
                      aria-label="Input suara keluhan">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="tabler-icon tabler-icon-microphone ti">
                        <path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5"></path>
                        <path d="M5 10a7 7 0 0 0 14 0"></path>
                        <path d="M8 21l8 0"></path>
                        <path d="M12 17l0 4"></path>
                      </svg>
                    </button>
                    <button class="grid h-6 w-6 place-items-center rounded-full bg-[#eef0f2] text-[#949aa4]"
                      type="button" aria-label="Bersihkan keluhan" @click="chiefComplaint = ''">↻</button>
                  </span>
                </label>

                <label class="block text-[10px] text-[#596579]">
                  Riwayat Penyakit <span class="text-[#ff4d5a]">*</span>
                  <textarea v-model="medicalHistory" required
                    class="mt-1 h-16 w-full rounded border border-[#d7d9de] p-2 text-[11px] outline-none focus:border-[#18b39d]" />
                  <span class="mt-1 flex gap-1">
                    <button class="grid h-6 w-6 place-items-center rounded-full bg-[#ff4d5a] text-white" type="button"
                      aria-label="Input suara riwayat penyakit">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="tabler-icon tabler-icon-microphone ti">
                        <path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5"></path>
                        <path d="M5 10a7 7 0 0 0 14 0"></path>
                        <path d="M8 21l8 0"></path>
                        <path d="M12 17l0 4"></path>
                      </svg>
                    </button>
                    <button class="grid h-6 w-6 place-items-center rounded-full bg-[#eef0f2] text-[#949aa4]"
                      type="button" aria-label="Bersihkan riwayat penyakit" @click="medicalHistory = ''">↻</button>
                  </span>
                </label>

                <label class="block text-[10px] text-[#596579]">
                  Catatan Dokter
                  <textarea v-model="doctorNotes"
                    class="mt-1 h-16 w-full rounded border border-[#d7d9de] p-2 text-[11px] outline-none focus:border-[#18b39d]" />
                </label>

                <div class="md:col-span-2">
                  <fieldset class="border-0 p-0">
                    <legend class="mb-1 text-[10px] text-[#596579]">Alergi <span class="text-[#ff4d5a]">*</span>
                    </legend>
                    <div class="mb-3 flex gap-3 text-[10px]">
                      <label class="inline-flex items-center gap-1"><input v-model="hasAllergy" class="accent-[#17aa91]"
                          type="radio" value="yes"> Ada</label>
                      <label class="inline-flex items-center gap-1"><input v-model="hasAllergy" class="accent-[#17aa91]"
                          type="radio" value="no"> Tidak Ada</label>
                    </div>
                  </fieldset>
                  <div v-if="hasAllergy === 'yes'" class="overflow-x-auto border border-[#e4e6e9]">
                    <table class="w-full min-w-[380px] border-collapse text-left text-[10px]">
                      <thead class="bg-[#d6faed] text-[#596579]">
                        <tr>
                          <th class="border-b-2 border-[#19c99b] px-3 py-3 font-medium">JENIS</th>
                          <th class="border-b-2 border-[#19c99b] px-3 py-3 font-medium">INFORMASI ALERGI</th>
                          <th class="w-14 border-b-2 border-[#19c99b] px-2 py-3 text-center font-medium">AKSI</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(allergy, index) in allergies" :key="index">
                          <td class="border-b border-[#e4e6e9] p-2">
                            <select v-model="allergy.kind"
                              class="h-8 w-full rounded border border-[#d7d9de] bg-white px-2">
                              <option disabled value="">Pilih Jenis Alergi</option>
                              <option>Obat</option>
                              <option>Makanan</option>
                              <option>Udara</option>
                              <option>Lainnya</option>
                            </select>
                          </td>
                          <td class="border-b border-[#e4e6e9] p-2">
                            <input v-model="allergy.information" class="h-8 w-full rounded border border-[#d7d9de] px-2"
                              placeholder="cth: Antibiotik">
                          </td>
                          <td class="border-b border-[#e4e6e9] p-2 text-center">
                            <button class="rounded border border-[#ffb6ba] px-2 py-1 text-[#ff4d5a]" type="button"
                              aria-label="Hapus alergi" @click="removeAllergy(index)">▤</button>
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colspan="3" class="p-2 text-center">
                            <button class="rounded border border-[#7bdac9] px-3 py-1 text-[#10a88e]" type="button"
                              @click="addAllergy">＋ Tambah</button>
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                <div>
                  <fieldset class="border-0 p-0">
                    <legend class="mb-1 text-[10px] text-[#596579]">Obat Rutin <span class="text-[#ff4d5a]">*</span>
                    </legend>
                    <div class="mb-3 flex gap-3 text-[10px]">
                      <label class="inline-flex items-center gap-1"><input v-model="hasMedication"
                          class="accent-[#17aa91]" type="radio" value="yes"> Ada</label>
                      <label class="inline-flex items-center gap-1"><input v-model="hasMedication"
                          class="accent-[#17aa91]" type="radio" value="no"> Tidak Ada</label>
                    </div>
                  </fieldset>
                  <textarea v-if="hasMedication === 'yes'" v-model="medicationNotes"
                    class="h-[104px] w-full rounded border border-[#d7d9de] bg-[#f8f8f9] p-2.5 text-[11px] outline-none focus:border-[#18b39d]"
                    placeholder="cth. Amoxicilin 3 kali sehari" />
                </div>
              </div>
            </section>

            <section class="overflow-hidden rounded-[5px] border border-[#edf0ef]">
              <button class="flex min-h-10 w-full items-center gap-2 px-3 text-left" type="button"
                :aria-expanded="sections.objective" @click="toggleSection('objective')">
                <span
                  class="grid h-7 w-7 place-items-center rounded-full border border-[#17b49e] bg-[#e7f7f3] text-[13px] text-[#596579]">O</span>
                <span class="font-semibold text-[#596579]">OBJECTIVE</span>
                <svg class="ml-auto h-4 w-4 transition-transform" :class="{ 'rotate-180': sections.objective }"
                  viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m5 7 5 5 5-5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="1.6" />
                </svg>
              </button>
              <div v-if="sections.objective" class="space-y-2.5 px-3 pb-3">
                <label class="block max-w-[380px] text-[10px] text-[#596579]">
                  Keadaan Umum
                  <textarea v-model="generalCondition"
                    class="mt-1 h-12 w-full rounded border border-[#d7d9de] p-2 text-[11px] outline-none focus:border-[#18b39d]" />
                </label>

                <section class="overflow-hidden rounded border border-[#e7eeec]">
                  <h3 class="m-0 bg-[#e7f5f2] px-2.5 py-2 text-[11px] font-semibold text-[#159b8a]">
                    ♡ TTV (Tanda Tanda Vital)
                  </h3>
                  <div class="space-y-2.5 p-2">
                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      <label class="block text-[10px] text-[#596579]">Tekanan Darah
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]">
                          <input v-model="firstVitals.systolic" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal" placeholder="Systole">
                          <span class="grid w-7 place-items-center border-x border-[#d7d9de]">/</span>
                          <input v-model="firstVitals.diastolic" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal" placeholder="Diastole">
                          <span class="grid w-14 place-items-center border-l border-[#d7d9de]">mmHG</span>
                        </div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Nadi
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]">
                          <input v-model="firstVitals.pulse" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal" placeholder="Denyut Nadi">
                          <span class="grid w-12 place-items-center border-x border-[#d7d9de]">x/mnt</span>
                          <select class="min-w-10 flex-1 bg-white px-2 outline-none" aria-label="Irama nadi">
                            <option value=""></option>
                            <option>Reguler</option>
                            <option>Irreguler</option>
                          </select>
                        </div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Gula Darah
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]">
                          <input v-model="firstVitals.glucose" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal">
                          <span class="grid w-14 place-items-center border-l border-[#d7d9de]">x/mnt</span>
                        </div>
                      </label>
                    </div>
                    <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
                      <label class="block text-[10px] text-[#596579]">Pernafasan
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="firstVitals.respiration" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-14 place-items-center border-l border-[#d7d9de]">mg/dL</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">SPO2
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="firstVitals.spo2" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">%</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Suhu
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="firstVitals.temperature" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">°C</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">BB
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="firstVitals.weight" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">Kg</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Tb
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="firstVitals.height" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">CM</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">LingKepala
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="firstVitals.headCircumference" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">CM</span></div>
                      </label>
                    </div>
                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      <label class="block text-[10px] text-[#596579]">BMI
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="firstVitals.bmi" class="min-w-0 flex-1 px-2 outline-none" inputmode="decimal"><span
                            class="grid w-14 place-items-center border-l border-[#d7d9de]">Kg/M²</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Kesadaran
                        <select v-model="firstVitals.awareness"
                          class="mt-1 h-8 w-full rounded border border-[#d7d9de] bg-white px-2 text-[10px] outline-none focus:border-[#18b39d]">
                          <option value="">Pilih Item Kesadaran</option>
                          <option>Compos Mentis</option>
                          <option>Apatis</option>
                          <option>Somnolen</option>
                          <option>Sopor</option>
                          <option>Koma</option>
                        </select>
                      </label>
                    </div>
                  </div>
                </section>

                <section class="overflow-hidden rounded border border-[#e7eeec]">
                  <h3 class="m-0 bg-[#e7f5f2] px-2.5 py-2 text-[11px] font-semibold text-[#159b8a]">
                    ♡ TTV (Tanda Tanda Vital)
                  </h3>
                  <div class="space-y-2.5 p-2">
                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      <label class="block text-[10px] text-[#596579]">Tekanan Darah
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]">
                          <input v-model="secondVitals.systolic" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal" placeholder="Systole">
                          <span class="grid w-7 place-items-center border-x border-[#d7d9de]">/</span>
                          <input v-model="secondVitals.diastolic" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal" placeholder="Diastole">
                          <span class="grid w-14 place-items-center border-l border-[#d7d9de]">mmHG</span>
                        </div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Nadi
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]">
                          <input v-model="secondVitals.pulse" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal" placeholder="Denyut Nadi">
                          <span class="grid w-12 place-items-center border-x border-[#d7d9de]">x/mnt</span>
                          <select class="min-w-10 flex-1 bg-white px-2 outline-none" aria-label="Irama nadi">
                            <option value=""></option>
                            <option>Reguler</option>
                            <option>Irreguler</option>
                          </select>
                        </div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Gula Darah
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.glucose" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-14 place-items-center border-l border-[#d7d9de]">mg/dL</span></div>
                      </label>
                    </div>
                    <p v-if="jnc7Classification" class="m-0 text-[10px] text-[#687385]">
                      JNC7 Classification: <strong class="font-medium text-[#ff914d]">{{ jnc7Classification }}</strong>
                    </p>
                    <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
                      <label class="block text-[10px] text-[#596579]">Pernafasan
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.respiration" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-14 place-items-center border-l border-[#d7d9de]">x/mnt</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">SPO2
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.spo2" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">%</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Suhu
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.temperature" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">°C</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">BB
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.weight" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">Kg</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Tb
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.height" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">CM</span></div>
                      </label>
                    </div>
                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
                      <div class="text-[10px] text-[#596579]">
                        Indeks Massa Tubuh
                        <div class="mt-1 grid grid-cols-2 gap-2">
                          <p class="m-0"><span class="block">WHO</span><strong
                              class="font-medium text-[#ff914d]">19.5Kg/M² (Overweight)</strong></p>
                          <p class="m-0"><span class="block">ASIA-PACIFIC</span><strong
                              class="font-medium text-[#ff4d5a]">21Kg/M² (Obese I)</strong></p>
                        </div>
                      </div>
                      <label class="block text-[10px] text-[#596579]">LingKepala
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.headCircumference" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-9 place-items-center border-l border-[#d7d9de]">CM</span></div>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Kesadaran
                        <select v-model="secondVitals.awareness"
                          class="mt-1 h-8 w-full rounded border border-[#d7d9de] bg-white px-2 text-[10px] outline-none focus:border-[#18b39d]">
                          <option value="">Pilih Nilai Kesadaran</option>
                          <option>Compos Mentis</option>
                          <option>Apatis</option>
                          <option>Somnolen</option>
                          <option>Sopor</option>
                          <option>Koma</option>
                        </select>
                      </label>
                      <label class="block text-[10px] text-[#596579]">Asam Urat
                        <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                            v-model="secondVitals.uricAcid" class="min-w-0 flex-1 px-2 outline-none"
                            inputmode="decimal"><span
                            class="grid w-14 place-items-center border-l border-[#d7d9de]">mg/dL</span></div>
                      </label>
                    </div>
                    <label class="block max-w-[220px] text-[10px] text-[#596579]">Kolesterol
                      <div class="mt-1 flex h-8 overflow-hidden rounded border border-[#d7d9de]"><input
                          v-model="secondVitals.cholesterol" class="min-w-0 flex-1 px-2 outline-none"
                          inputmode="decimal"><span
                          class="grid w-14 place-items-center border-l border-[#d7d9de]">mg/dL</span></div>
                    </label>
                  </div>
                </section>

                <section class="overflow-hidden rounded border border-[#e7eeec]">
                  <h3 class="m-0 bg-[#e7f5f2] px-2.5 py-2 text-[11px] font-semibold text-[#159b8a]">
                    ♡ Pemeriksaan Fisik
                  </h3>
                  <div class="space-y-1.5 p-2">
                    <p class="m-0 flex items-center gap-2 rounded bg-[#ffe3e5] px-3 py-3 text-[10px] text-[#ff4d5a]">
                      <span
                        class="grid h-5 w-5 shrink-0 place-items-center rounded bg-[#ff4d5a] font-bold text-white">i</span>
                      Mohon isi Pemeriksaan Fisik jika ditemukan kelainan pada keadaan fisik pasien.
                    </p>
                    <button
                      class="flex min-h-10 w-full items-center justify-between rounded border border-[#e4e6e9] bg-white px-3 text-left text-[10px] text-[#687385] shadow-sm"
                      type="button" :aria-expanded="generalConditionExpanded"
                      @click="generalConditionExpanded = !generalConditionExpanded">
                      Klik untuk Menampilkan Bagian Keadaan Umum
                      <svg class="h-3.5 w-3.5 transition-transform" :class="{ 'rotate-180': generalConditionExpanded }"
                        viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path d="m5 7 5 5 5-5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                          stroke-width="1.6" />
                      </svg>
                    </button>
                    <label v-if="generalConditionExpanded" class="block text-[10px] text-[#596579]">
                      Keterangan Keadaan Umum
                      <textarea v-model="physicalExamNotes"
                        class="mt-1 h-16 w-full rounded border border-[#d7d9de] p-2 text-[11px] outline-none focus:border-[#18b39d]" />
                    </label>
                  </div>
                </section>

                <section class="overflow-hidden rounded border border-[#e7eeec]">
                  <h3 class="m-0 bg-[#e7f5f2] px-2.5 py-2 text-[11px] font-semibold text-[#159b8a]">
                    Status Lokalis
                  </h3>
                  <div class="space-y-2 p-2">
                    <div v-for="(item, index) in localAnatomies" :key="index"
                      class="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_2fr_auto]">
                      <select v-model="item.anatomy"
                        class="h-8 rounded border border-[#d7d9de] bg-white px-2 text-[10px]">
                        <option value="">Pilih Anatomi</option>
                        <option>Kepala</option>
                        <option>Mata</option>
                        <option>Telinga</option>
                        <option>Hidung</option>
                        <option>Thorax</option>
                        <option>Abdomen</option>
                        <option>Ekstremitas</option>
                      </select>
                      <input v-model="item.note" class="h-8 rounded border border-[#d7d9de] px-2 text-[10px]"
                        placeholder="Keterangan status lokalis">
                      <button class="rounded border border-[#ffb6ba] px-3 text-[#ff4d5a]" type="button"
                        aria-label="Hapus anatomi" @click="removeLocalAnatomy(index)">Hapus</button>
                    </div>
                    <button class="min-h-8 w-full rounded bg-[#e1e1e5] px-4 text-[10px] text-[#596579] sm:w-60"
                      type="button" @click="addLocalAnatomy">
                      ＋ Tambah Anatomi
                    </button>
                  </div>
                </section>
              </div>
            </section>

            <section class="overflow-hidden rounded-[5px] border border-[#edf0ef]">
              <button class="flex min-h-10 w-full items-center gap-2 px-3 text-left" type="button"
                :aria-expanded="sections.assessment" @click="toggleSection('assessment')">
                <span
                  class="grid h-7 w-7 place-items-center rounded-full border border-[#17b49e] bg-[#e7f7f3] text-[13px] text-[#596579]">A</span>
                <span class="font-semibold text-[#596579]">ASSESSMENT</span>
                <svg class="ml-auto h-4 w-4 transition-transform" :class="{ 'rotate-180': sections.assessment }"
                  viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m5 7 5 5 5-5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="1.6" />
                </svg>
              </button>
              <div v-if="sections.assessment" class="px-3 pb-3">
                <label class="block text-[10px] text-[#596579]">
                  Diagnosis / Assessment
                  <textarea v-model="assessment"
                    class="mt-1 h-20 w-full rounded border border-[#d7d9de] p-2 text-[11px] outline-none focus:border-[#18b39d]" />
                </label>
                <p class="mb-0 mt-2 text-[10px] text-[#89909e]">
                  Riwayat diagnosis terakhir: {{ patient.lastPrescription.diagnosis }}
                </p>
              </div>
            </section>

            <section class="overflow-hidden rounded-[5px] border border-[#edf0ef]">
              <button class="flex min-h-10 w-full items-center gap-2 px-3 text-left" type="button"
                :aria-expanded="sections.planning" @click="toggleSection('planning')">
                <span
                  class="grid h-7 w-7 place-items-center rounded-full border border-[#17b49e] bg-[#e7f7f3] text-[13px] text-[#596579]">P</span>
                <span class="font-semibold text-[#596579]">PLANNING</span>
                <svg class="ml-auto h-4 w-4 transition-transform" :class="{ 'rotate-180': sections.planning }"
                  viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="m5 7 5 5 5-5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="1.6" />
                </svg>
              </button>
              <div v-if="sections.planning" class="px-3 pb-3">
                <label class="block text-[10px] text-[#596579]">
                  Rencana Terapi dan Tindak Lanjut
                  <textarea v-model="plan"
                    class="mt-1 h-20 w-full rounded border border-[#d7d9de] p-2 text-[11px] outline-none focus:border-[#18b39d]" />
                </label>
              </div>
            </section>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[#edf0ef] px-3 py-2">
            <p v-if="savedMessage" class="m-0 text-[10px]"
              :class="savedMessage.startsWith('Keluhan') ? 'text-[#ff4d5a]' : 'text-[#159b8a]'" role="status">
              {{ savedMessage }}
            </p>
            <div class="ml-auto flex gap-2">
              <button class="rounded bg-[#f0f1f3] px-4 py-2 text-[10px] font-medium text-[#7b7d86]" type="button"
                @click="resetAssessment">
                Batal
              </button>
              <button
                class="rounded bg-[#19c65b] px-4 py-2 text-[10px] font-semibold text-white shadow-sm hover:bg-[#11b54e]"
                type="button" @click="saveAssessment">
                ✓ Simpan
              </button>
            </div>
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
    <Footer />
  </div>
</template>

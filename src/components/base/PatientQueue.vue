<script setup lang="ts">
import { ref } from 'vue';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import DoctorPatientCard from './PatientCard.vue';
import { patientsData } from '../../constants/patient-data';
import { useRoute, useRouter } from 'vue-router';

const search = ref('');
const selectedMedicineType = ref<'jadi' | 'racikan'>('jadi');
const router = useRouter();
const route = useRoute();

const props = defineProps<{
  isDetail?:boolean,
  isUseTab?:boolean,
  initialPatientId?: string
}>();

const patients = patientsData.map((patient, index) => ({
  id: patient.medicalRecordNumber,
  department: patient.queue.status,
  patientCode: patient.queue.queueCode,
  payer_type: patient.payer ?? '',
  name: patient.name,
  record: patient.medicalRecordNumber,
  age: patient.ageText,
  doctor: patient.queue.doctor ?? '',
  critical: patient.queue.isCritical,
  active: index === 0,
  cito: patient.queue.isCito,
}));

type Patient = (typeof patients)[number];



const activePatientKey = ref(route.params.id ?? props.initialPatientId);

async function selectPatient(patient: Patient): Promise<void> {
  const result = await Swal.fire({
    title: 'Apakah anda ingin mengganti pasien?',
    text: patient.name,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Ya, ganti pasien',
    cancelButtonText: 'Batal',
    confirmButtonColor: '#12a88d',
  });

  if (result.isConfirmed) {
    activePatientKey.value = patient.id;
    router.push({name:route.name, params:{id: patient.id}});
  }
}
</script>

<template>
  <aside class="flex h-[calc(83.333333vh)] min-h-0 min-w-0 flex-col overflow-hidden rounded-[5px] bg-white shadow-[0_1px_8px_#203d3620]">
    <header class="flex h-7.5 items-center gap-1.5 px-2 text-[10px] text-[#666875]">
      <span class="rounded bg-[#d8f4ed] px-1.25 py-0.5 font-bold text-[#129b8b]">{{ patients.length }}</span>
      <span class="whitespace-nowrap">Total Pasien</span>
      <span class="ml-auto rounded bg-[#ffe1e2] px-1.25 py-0.5 font-bold text-[#ff515d]">
        {{ patients.filter((patient) => patient.critical).length }}
      </span>
      <strong class="whitespace-nowrap font-semibold text-[#f0525d]">Pasien kritis</strong>
      <button
        class="grid h-6.5 w-6.5 shrink-0 place-items-center rounded border border-[#17a892] bg-[#d9f3ed] text-lg leading-none text-[#009d89]"
        type="button" aria-label="Tutup daftar pasien">
        ‹
      </button>
    </header>

    <div class="flex gap-1.5 px-2 pt-0.75">
      <label
        class="flex h-7.25 min-w-0 flex-1 items-center justify-center gap-1.25 rounded-[5px] border border-[#d9d9df] px-1.75 text-lg text-[#777782]">
        <span aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 30 30">
            <path d="M0 0h24v24H0z" fill="none" />
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"
              d="m21 21l-4.486-4.494M19 10.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0Z" />
          </svg>
        </span>
        <input v-model="search" class="w-full min-w-0 border-0 text-[10px] text-[#60616b] outline-none" type="search"
          placeholder="Ketik nama, no. RM atau no." aria-label="Cari pasien">
      </label>
      <button
        class="grid h-6.5 w-6.5 shrink-0 place-items-center rounded border border-[#12b68d] bg-[#12b68d] text-[13px] text-white"
        type="button" aria-label="Filter pasien">
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
          <path d="M0 0h24v24H0z" fill="none" />
          <g fill="none">
            <path fill="currentColor"
              d="M6.62 11.22L2.87 7.46l-.18-.18a3 3 0 0 1-.8-1.9v-.26c0-.3 0-.44.02-.57a3 3 0 0 1 2.74-2.74h14.77a3 3 0 0 1 2.75 2.74v.82a3 3 0 0 1-.97 2.1l-3.75 3.75c-.87.87-1.3 1.3-1.53 1.85s-.23 1.16-.23 2.4v.67c0 .93 0 1.4-.13 1.82a3 3 0 0 1-.35.76c-.24.37-.6.67-1.3 1.27c-1.91 1.6-2.86 2.4-3.67 2.35a2 2 0 0 1-1.3-.6c-.56-.58-.56-1.83-.56-4.32v-1.96c0-1.23 0-1.84-.23-2.39s-.66-.98-1.53-1.85"
              opacity=".2" />
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="m2.87 7.46l3.75 3.76c.87.87 1.3 1.3 1.53 1.85s.23 1.16.23 2.4v1.95c0 2.5 0 3.74.56 4.32a2 2 0 0 0 1.3.6c.8.06 1.76-.74 3.66-2.35c.71-.6 1.07-.9 1.31-1.27a3 3 0 0 0 .35-.76c.13-.43.13-.9.13-1.82v-.68c0-1.23 0-1.84.23-2.39s.66-.98 1.53-1.85l3.75-3.76l.18-.18a3 3 0 0 0 .8-1.9v-.26l-.01-.57a3 3 0 0 0-2.75-2.74H4.65A3 3 0 0 0 1.9 4.55l-.01.57v.25a3 3 0 0 0 .97 2.1" />
          </g>
        </svg>
      </button>
      <button
        class="grid h-6.5 w-6.5 shrink-0 place-items-center rounded border border-[#ff914d] bg-white text-[15px] text-[#ff914d]"
        type="button" aria-label="Urutkan pasien">
        <svg viewBox="0 0 24 24" width="1.2em" height="1.2em" aria-hidden="true">
          <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="m3 9l4-4l4 4M7 5v14m14-4l-4 4l-4-4m4 4V5" />
        </svg>
      </button>
    </div>

    <div class="flex justify-between gap-1 whitespace-nowrap px-2 pt-1 text-[9px] text-[#7a7a84]">
      <span>Menampilkan 80 dari 100 data pasien</span>
      <button class="text-[#00a58e]" type="button" @click="search = ''">Reset Filter</button>
    </div>

    <div v-if="isUseTab" class="mt-1 flex border-b border-[#cddde2]">
      <button
        class="flex-1 rounded-t-sm border border-[#cddde2] px-2 py-1.5 text-[10px] font-semibold"
        :class="selectedMedicineType === 'jadi'
          ? 'border-b-white bg-white text-[#009e8c]'
          : 'bg-[#e5f5f1] text-[#52677b]'"
        type="button"
        :aria-pressed="selectedMedicineType === 'jadi'"
        @click="selectedMedicineType = 'jadi'"
      >
        Obat Jadi
      </button>
      <button
        class="-ml-px flex-1 rounded-t-sm border border-[#cddde2] px-2 py-1.5 text-[10px] font-semibold"
        :class="selectedMedicineType === 'racikan'
          ? 'border-b-white bg-white text-[#009e8c]'
          : 'bg-[#e5f5f1] text-[#52677b]'"
        type="button"
        :aria-pressed="selectedMedicineType === 'racikan'"
        @click="selectedMedicineType = 'racikan'"
      >
        Obat Racikan
      </button>
    </div>

    <div class="flex min-h-0 flex-1 flex-col gap-0.75 overflow-y-auto px-1.75 pt-1 pb-2">
      <DoctorPatientCard v-for="patient in patients" :key="patient.id"
        v-show="!search || `${patient.name} ${patient.record}`.toLowerCase().includes(search.toLowerCase())"
        v-bind="patient"
        :is-detail="isDetail"
        :active="patient.id === activePatientKey"
        @select="selectPatient(patient)" />
    </div>
  </aside>
</template>

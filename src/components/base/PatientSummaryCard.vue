<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { formatDate } from '../../helper/formatDate';
import type { PatienSummary } from '../../types/patient';

type AttendanceStatus = 'present' | 'not-arrived' | 'absent';

const props = defineProps<{
  isDetail: boolean;
  patient: PatienSummary;
  isCall?: boolean;
}>();

const router = useRouter();
const emit = defineEmits<{
  confirm: [payload: { attendance: AttendanceStatus; reservationCode?: string; note?: string }];
  viewNurseAssessment: [];
}>();

const isCallModalOpen = ref(false);
const attendance = ref<AttendanceStatus>('present');
const reservationCode = ref('');
const absenceNote = ref('');
const validationMessage = ref('');

function openCallModal(): void {
  attendance.value = 'present';
  reservationCode.value = '';
  absenceNote.value = '';
  validationMessage.value = '';
  isCallModalOpen.value = true;
}

function callPatient(): void {
  const announcement = `Memanggil pasien dengan nomor antrean ${props.patient.queueCode} atas nama ${props.patient.name}`;
  const utterance = new SpeechSynthesisUtterance(announcement);
  utterance.lang = 'id-ID';
  window.speechSynthesis.speak(utterance);
}

function confirmCall(): void {
  if (attendance.value === 'present' && !reservationCode.value) {
    validationMessage.value = 'Pilih nomor reservasi penunjang.';
    return;
  }

  if (attendance.value === 'absent' && !absenceNote.value.trim()) {
    validationMessage.value = 'Catatan wajib diisi untuk pasien tidak hadir.';
    return;
  }

  const payload: { attendance: AttendanceStatus; reservationCode?: string; note?: string } = {
    attendance: attendance.value,
  };

  if (attendance.value === 'present') payload.reservationCode = reservationCode.value;
  if (attendance.value === 'absent') payload.note = absenceNote.value.trim();

  emit('confirm', payload);
  isCallModalOpen.value = false;
  void router.push({
    name: 'kajian-dokter',
    params: { id: props.patient.medicalRecordNumber },
  });
}

function handleActionButton(): void {
  if (props.isCall === false) {
    emit('viewNurseAssessment');
    return;
  }

  openCallModal();
}
</script>
<template>
  <section class="rounded-[5px] bg-white px-2.5 pt-2.25 pb-1.75 shadow-[0_1px_5px_#152d2818]">
    <div class="flex items-center justify-between gap-2">
      <div class="min-w-0">
        <h1 class="mb-1.5 text-[11px] font-bold text-[#777782]">
          {{ patient.name }} <a class="text-[#1596de] no-underline" href="#" @click.prevent>({{ patient.queueCode }})</a>
          <small class="text-[#252525]"> {{ patient.ageText }} <span class="text-[#3dc02c]">({{ patient.ageCategory }})</span></small>
        </h1>
        <div class="flex flex-wrap items-center gap-x-3.25 gap-y-1.75 text-[9px] text-[#7b7b84]">
          <span class="inline-flex items-center gap-1 whitespace-nowrap">
            <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0">
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                stroke-width="2"
                d="M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm3 12v.01M14 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1zM7 7v.01M4 15a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm13-8v.01M14 14h3m3 0v.01M14 14v3m0 3h3m0-3h3m0 0v3">
              </path>
            </svg>
            RM: {{ patient.medicalRecordNumber }}
          </span>
          <span class="inline-flex items-center gap-1 whitespace-nowrap">
            <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0">
              <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                <path d="M3 20h18v-8a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3z"></path>
                <path
                  d="M3 14.803A2.4 2.4 0 0 0 4 15a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2-1a2.4 2.4 0 0 1 2-1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1c.35.007.692-.062 1-.197M12 4l1.465 1.638a2 2 0 1 1-3.015.099z">
                </path>
              </g>
            </svg>
            {{ formatDate(patient.dateOfBirth) }}
          </span>
          <span class="inline-flex items-center gap-1 whitespace-nowrap">
            <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0">
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                stroke-width="2" d="M7 9a5 5 0 1 0 10 0A5 5 0 1 0 7 9m5 5v7m-3-3h6"></path>
            </svg>
            {{ patient.gender }}
          </span>
          <span>ALERGI: <strong class="text-[#ff4c5a]">YA</strong></span>
          <span class="inline-flex items-center gap-1 whitespace-nowrap" v-if="isDetail">
            <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0">
              <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                <path d="M7 15H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path>
                <path d="M7 10a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"></path>
                <path d="M12 14a2 2 0 1 0 4 0a2 2 0 0 0-4 0"></path>
              </g>
            </svg>
            {{ patient.payer }}
          </span>
          <a v-if="isDetail" class="text-[#1596de] no-underline" href="#" @click.prevent>DETAIL →</a>
        </div>
      </div>
      <button
        class="flex shrink-0 items-center gap-1 rounded-[5px] px-3.75 py-2 text-[10px] font-bold leading-none text-white"
        :class="props.isCall === false
          ? 'bg-[#19c65b] shadow-[0_2px_4px_#19c65b40] hover:bg-[#11b54e]'
          : 'bg-[#ff4d5a] shadow-[0_2px_4px_#ff4d5a40]'"
        type="button"
        :aria-expanded="props.isCall === false ? undefined : isCallModalOpen"
        @click="handleActionButton"
      >
        <span class="inline-flex shrink-0 items-center text-xs">
          <svg v-if="props.isCall !== false" viewBox="0 0 24 24" width="1.2em" height="1.2em" class="tf-icons ti ti-xs" aria-hidden="true">
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3H4a4 4 0 0 0 2-3v-3a7 7 0 0 1 4-6M9 17v1a3 3 0 0 0 6 0v-1m6-10.273A11.05 11.05 0 0 0 18.206 3M3 6.727A11.05 11.05 0 0 1 5.792 3">
            </path>
          </svg>
          <svg v-else viewBox="0 0 20 20" class="h-3.5 w-3.5" fill="none" aria-hidden="true">
            <path d="M5 3.5h7l3 3v10H5v-13Z" stroke="currentColor" stroke-width="1.5" />
            <path d="M12 3.5v3h3M8 10h4m-4 3h4" stroke="currentColor" stroke-linecap="round"
              stroke-width="1.5" />
          </svg>
        </span>
        <span>{{ props.isCall === false ? 'Lihat Kajian Perawat' : 'Panggil' }}</span>
        <svg v-if="props.isCall === false" class="ml-1 h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m5 7 5 5 5-5" stroke="currentColor" stroke-linecap="round"
            stroke-linejoin="round" stroke-width="1.8" />
        </svg>
      </button>
    </div>
    <div
      class="mt-2 flex flex-wrap items-center gap-x-3.25 gap-y-1.75 border-t border-[#edf0ef] pt-1.75 text-[9px] text-[#7b7b84]"
      v-if="isDetail"
      >
      <span class="inline-flex items-center gap-1 whitespace-nowrap">
        <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0">
          <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm9 3.5v7M9 10l6 4m-6 0l6-4">
          </path>
        </svg>
       {{ patient.reservationCode }}
      </span>
      <span class="inline-flex items-center gap-1 whitespace-nowrap">
        <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0">
          <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
            <path d="M6 4H5a2 2 0 0 0-2 2v3.5a5.5 5.5 0 0 0 11 0V6a2 2 0 0 0-2-2h-1"></path>
            <path d="M8 15a6 6 0 1 0 12 0v-3m-9-9v2M6 3v2"></path>
            <path d="M18 10a2 2 0 1 0 4 0a2 2 0 0 0-4 0"></path>
          </g>
        </svg>
        {{ patient.doctorName }} - {{ patient.clinic }}
      </span>
      <span class="inline-flex items-center gap-1 whitespace-nowrap">
        <svg viewBox="0 0 24 24" class="h-3 w-3 shrink-0">
          <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
            <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
            <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2M9 9h1m-1 4h6m-6 4h6"></path>
          </g>
        </svg>
        NO. SEP: {{ patient.sepNumber }}
      </span>
    </div>
  </section>

  <Teleport to="body">
    <div
      v-if="isCallModalOpen"
      class="fixed inset-0 z-1000 flex items-center justify-center bg-[#20242c]/25 p-4"
      @click.self="isCallModalOpen = false"
      @keydown.esc="isCallModalOpen = false"
    >
      <section
        class="relative w-full max-w-[540px] rounded-md bg-white px-7 pb-6 pt-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-modal-title"
      >
        <button
          class="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded bg-white text-lg leading-none text-[#98a0ac] shadow"
          type="button"
          aria-label="Tutup konfirmasi pemanggilan"
          @click="isCallModalOpen = false"
        >×</button>

        <h2 id="call-modal-title" class="m-0 text-[17px] font-semibold text-[#10a88e]">
          Konfirmasi Pemanggilan Pasien
        </h2>

        <div class="mt-4 flex flex-col items-center text-center">
          <div class="grid h-12 w-12 place-items-center rounded-full bg-[#ffe3e5] text-[#ff4d5a]">
            <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 10v4h4l5 4V6l-5 4H3Z" stroke="currentColor" stroke-linecap="round"
                stroke-linejoin="round" stroke-width="1.8" />
              <path d="M16 9a5 5 0 0 1 0 6m2-8a8 8 0 0 1 0 10" stroke="currentColor"
                stroke-linecap="round" stroke-width="1.8" />
            </svg>
          </div>
          <p class="mb-0 mt-3 text-[15px] leading-6 text-[#777782]">
            Memanggil Pasien dengan No. Antrian <strong>{{ patient.queueCode }}</strong> atas Nama
            <strong class="block text-[17px] text-[#33343a]">{{ patient.name }}</strong>
          </p>
          <button
            class="mt-2 inline-flex items-center gap-1.5 rounded bg-[#ff4d5a] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm"
            type="button"
            @click="callPatient"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 10v4h4l5 4V6l-5 4H3Z" stroke="currentColor" stroke-linecap="round"
                stroke-linejoin="round" stroke-width="1.8" />
              <path d="M16 9a5 5 0 0 1 0 6" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" />
            </svg>
            Panggil Pasien
          </button>
        </div>

        <fieldset class="mt-2 border-0 p-0">
          <legend class="mb-1.5 w-full text-center text-[12px] font-medium text-[#555762]">
            Apakah Pasien Hadir? <span class="text-[#ff4d5a]">*</span>
          </legend>
          <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] text-[#545663]">
            <label class="inline-flex cursor-pointer items-center gap-1">
              <input v-model="attendance" class="accent-[#10a88e]" type="radio" value="present">
              Hadir
            </label>
            <label class="inline-flex cursor-pointer items-center gap-1">
              <input v-model="attendance" class="accent-[#10a88e]" type="radio" value="not-arrived">
              Belum Hadir
            </label>
            <label class="inline-flex cursor-pointer items-center gap-1">
              <input v-model="attendance" class="accent-[#10a88e]" type="radio" value="absent">
              Tidak Hadir
            </label>
          </div>
        </fieldset>

        <div v-if="attendance === 'present'" class="mt-4">
          <label for="call-reservation" class="mb-1.5 block text-center text-[12px] text-[#555762]">
            Pilih No. Reservasi <span class="text-[#ff4d5a]">*</span>
          </label>
          <select
            id="call-reservation"
            v-model="reservationCode"
            class="h-10 w-full rounded border border-[#d6d9df] bg-white px-3 text-[13px] text-[#8b95a5] outline-none focus:border-[#10a88e]"
            @change="validationMessage = ''"
          >
            <option disabled value="">Pilih No. Reservasi Penunjang</option>
            <option
              v-for="reservation in patient.patientReservations"
              :key="reservation.reservationCode"
              :value="reservation.reservationCode"
            >
              {{ reservation.reservationCode }} - {{ reservation.requestedAction }}
            </option>
          </select>
        </div>

        <label v-else-if="attendance === 'absent'" class="mt-3 block text-[12px] text-[#555762]">
          Catatan <span class="text-[#ff4d5a]">*</span>
          <textarea
            v-model="absenceNote"
            class="mt-1 block min-h-24 w-full resize-y rounded border border-[#d6d9df] p-2 text-[13px] text-[#555762] outline-none focus:border-[#10a88e]"
            @input="validationMessage = ''"
          ></textarea>
        </label>

        <p v-if="validationMessage" class="mb-0 mt-2 text-center text-[12px] text-[#ff4d5a]" role="alert">
          {{ validationMessage }}
        </p>

        <div class="mt-4 flex justify-end gap-2">
          <button
            class="rounded bg-[#f0f1f3] px-5 py-2.5 text-[12px] font-semibold text-[#8b909a]"
            type="button"
            @click="isCallModalOpen = false"
          >Tutup</button>
          <button
            class="inline-flex items-center gap-1 rounded bg-[#1fc45b] px-5 py-2.5 text-[12px] font-semibold text-white shadow-sm"
            type="button"
            @click="confirmCall"
          >
            <span aria-hidden="true">✓</span> Konfirmasi
          </button>
        </div>
      </section>
    </div>
  </Teleport>
</template>

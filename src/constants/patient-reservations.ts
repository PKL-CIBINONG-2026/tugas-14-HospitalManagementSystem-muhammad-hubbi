import type { PatientReservation } from '../types/patient-reservation';

export const patientReservations: PatientReservation[] = [
  {
    code: 'RG0081',
    referringDoctor: 'dr. Adi Indrawjaya - Poli Penyakit Dalam',
    requestedActions: 'Kultur dan Resistensi, Faeces Rutin',
    additionalActions: 2,
    critical: true,
  },
  {
    code: 'RG0082',
    referringDoctor: 'dr. Hadi Mukti Hadi - Poli Penyakit Dalam',
    requestedActions: 'Thorax',
  },
];

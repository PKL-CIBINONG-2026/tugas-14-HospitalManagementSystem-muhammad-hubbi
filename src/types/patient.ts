export type JenisKelamin = "PEREMPUAN" | "LAKI-LAKI";

export type KategoriUsia = "ANAK" | "DEWASA" | "PRA-LANSIA" | "LANSIA";

export type StatusAntrean =
  | "ANTREAN PERAWAT"
  | "KAJIAN PERAWAT"
  | "ANTREAN DOKTER"
  | "KAJIAN DOKTER"
  | "LABORATORIUM"
  | "RADIOLOGI"
  | "RESCHEDULED"
  | "FISIOTERAPI"
  | "KONSUL GIZI"
  | "VERIFIKASI RM"
  | "SELESAI";

export type TipePeresepan = "OBAT JADI" | "OBAT RACIKAN";

export type StatusPeresepan = "DRAF" | "SELESAI";

export type JenisItemObat = "Obat" | "Racikan";

export interface InfoAntrean {
  status: StatusAntrean;
  queueCode: string;
  reservationCode: string | null;
  isCritical: boolean;
  isCito: boolean;
  doctor: string | null;
  clinic: string | null;
}

export interface KunjunganAktif {
  visitCode: string;
  sepNumber: string;
  doctor: string;
  clinic: string;
}

export interface RiwayatKeluhanDiagnosis {
  reservationDate: string; // ISO date: YYYY-MM-DD
  reservationNumber: string;
  complaint: string;
  diagnosis: string;
  clinic: string;
  doctorName: string;
}

export interface TtvRecord {
  date: string; // YYYY-MM-DD
  bloodPressureMmHg: string; // contoh: "110/70"
  temperatureCelsius: number;
  pulsePerMinute: number;
  respiratoryRatePerMinute: number;
  oxygenSaturationPercent: number;
}

export type StatusPenunjang = "Normal" | "Kritis";

export interface RiwayatPenunjangItem {
  date: string; // YYYY-MM-DD
  code: string;
  category: string;
  detail: string | null;
  status: StatusPenunjang;
}

export interface ObatResepTerakhir {
  type: JenisItemObat;
  name: string;
  quantity: string;
  stock: string;
  price: string;
  frequency: string;
  notes: string;
}

export interface ResepTerakhirDiberikan {
  date: string; // YYYY-MM-DD
  code: string;
  doctorName: string;
  doctorPhone: string;
  diagnosis: string;
  prescriptionSource: string;
  medicines: ObatResepTerakhir[];
}

export interface ImtData {
  heightCm: number;
  weightKg: number;
  bmiKgPerM2: number | null;
  idealWeightKg: number;
  idealWeightPercentage: number;
}

export interface RiwayatTindakanKedokteran {
  date: string; // YYYY-MM-DD
  procedureName: string;
  performedBy: string;
}

export interface RiwayatGdaItem {
  date: string; // YYYY-MM-DD
  gdaResult: string; // contoh: "154 mg/dL"
  referenceRange?: string;
}

export interface ReservasiPasienItem {
  reservationCode: string;
  isCito: boolean;
  actionSource: string;
  requestedAction: string;
  referringDoctor: string;
  additionalActions?: string;
}

export interface DokterInfo {
  name: string;
  phone: string;
}

export interface ItemPeresepanObat {
  kind: JenisItemObat;
  name: string;
  quantity: string;
  stock: string | null;
  sellingPrice: number;
  frequency: string;
  notes: string | null;
}

export interface Icd10Diagnosis {
  code: string;
  name: string;
}

export interface PatientDiagnosisSummary {
  icd10: Icd10Diagnosis[];
  otherDiagnoses: string[];
}

export interface PeresepanObatDraf {
  reservationInfo: string;
  prescriptionType: TipePeresepan;
  status: StatusPeresepan;
  draftSavedAt: string; // ISO datetime
  doctor: DokterInfo;
  prescriptionNotes: string;
  diagnosis: PatientDiagnosisSummary;
  items: ItemPeresepanObat[];
  totalSellingPrice: number;
}

export interface PasienMockup {
  medicalRecordNumber: string;
  name: string;
  dateOfBirth: string; // YYYY-MM-DD
  gender: JenisKelamin;
  ageText: string;
  ageCategory: KategoriUsia;
  allergy: boolean;
  payer: string ;
  queue: InfoAntrean;
  activeVisit: KunjunganAktif;
  complaintAndDiagnosisHistory: RiwayatKeluhanDiagnosis[];
  vitalSigns: TtvRecord[];
  supportingReferringDoctor: string;
  supportingHistory: RiwayatPenunjangItem[];
  lastPrescription: ResepTerakhirDiberikan;
  bmi: ImtData;
  medicalProcedureHistory: RiwayatTindakanKedokteran[];
  gdaHistory: RiwayatGdaItem[];
  patientReservations: ReservasiPasienItem[];
  prescriptionDraft: PeresepanObatDraf;
}

export interface RingkasanAntrean {
  totalPatients: number;
  criticalPatients: number;
  displayed: number;
}

export interface SimrsMockupResponse {
  queueSummary: RingkasanAntrean;
  patients: PasienMockup[];
}

export interface PatienSummary {
  name: string;
  queueCode: string;
  ageText: string;
  ageCategory: string;
  medicalRecordNumber: string;
  dateOfBirth: string;
  gender: string;
  payer: string;
  reservationCode: string;
  doctorName: string;
  clinic: string;
  patientReservations: ReservasiPasienItem[];
  sepNumber?: string;
}

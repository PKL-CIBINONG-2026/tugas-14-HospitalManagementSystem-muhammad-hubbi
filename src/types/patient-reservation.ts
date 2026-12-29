export interface PatientReservation {
  code: string;
  referringDoctor: string;
  requestedActions: string;
  additionalActions?: number;
  critical?: boolean;
}

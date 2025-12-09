export type ClaimStatus = 'Approved' | 'Pending' | 'Denied';

export interface ClaimedItem {
  name: string;
  dateOfService: string;
  billed: number;
  covered: number;
}

export interface Document {
  name: string;
  size: string;
}

export interface PatientDetails {
  name: string;
  policyNumber: string;
  provider: string;
}

export interface Claim {
  id: string;
  displayId: string;
  patientName: string;
  amount: number;
  status: ClaimStatus;
  date: string;
  submittedDate: string;
  totalAmountClaimed: number;
  totalAmountApproved: number;
  amountPaid: number;
  patientDetails: PatientDetails;
  claimedItems: ClaimedItem[];
  documents: Document[];
}

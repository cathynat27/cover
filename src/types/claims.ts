export type ClaimStatus = 'Approved' | 'Pending' | 'Denied';

// API Response Types
export interface ApiClaimDocument {
  claim_id: number;
  document_type: string;
  file_path: string;
  uploaded_at: string;
}

export interface ApiClaim {
  id: number;
  documentId: string;
  claim_number: string;
  policy_id: string;
  member_id: string;
  customer_id: string;
  provider_id: string;
  submitted_by: string;
  claim_type: string;
  incident_date: string;
  incident_description: string;
  service_date_start: string;
  service_date_end: string;
  currency: string;
  claim_status: string;
  priority_level: string;
  total_claimed_amount: number;
  eligible_amount: number;
  co_payment_amount: number;
  deductible_amount: number;
  amount_approved: number | null;
  amount_paid: number | null;
  payment_date: string | null;
  diagnosis_codes: string[];
  procedure_codes: string[];
  doctor_notes: string;
  treatment_type: string;
  documents: ApiClaimDocument[];
  benefit_limit_before: number;
  benefit_limit_after: number;
  remaining_limit: number;
  is_pre_authorized: boolean;
  pre_authorization_code: string | null;
  reviewed_by: string;
  reviewed_at: string;
  approved_by: string | null;
  approved_at: string | null;
  rejected_by: string | null;
  rejection_reason: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string | null;
}

export interface ApiClaimsResponse {
  data: ApiClaim[];
}

// UI Types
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
  memberId?: string;
}

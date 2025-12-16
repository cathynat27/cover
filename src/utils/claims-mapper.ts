import { ApiClaim, Claim, ClaimStatus } from '../types/claims';

export const mapApiClaimToUiClaim = (apiClaim: ApiClaim): Claim => {
  // Map API status to UI status
  const mapStatus = (status: string): ClaimStatus => {
    switch (status.toLowerCase()) {
      case 'approved':
        return 'Approved';
      case 'pending':
      case 'on-hold':
      case 'submitted':
        return 'Pending';
      case 'denied':
      case 'rejected':
        return 'Denied';
      default:
        return 'Pending';
    }
  };

  // Format date to match UI expectations (e.g., "Jan 15, 2024")
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Format short date (e.g., "08/15/2023")
  const formatShortDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    });
  };

  // Extract patient name from customer_id (you may need to adjust this based on your actual data)
  const getPatientName = (): string => {
    // This is a placeholder - you should fetch actual patient data
    return `Patient ${apiClaim.member_id}`;
  };

  // Map claimed items from procedure codes and diagnosis codes
  const claimedItems = apiClaim.procedure_codes.map((code, index) => ({
    name: `${code} - ${apiClaim.treatment_type}`,
    dateOfService: formatDate(apiClaim.service_date_start),
    billed: apiClaim.total_claimed_amount / apiClaim.procedure_codes.length,
    covered: (apiClaim.eligible_amount || 0) / apiClaim.procedure_codes.length,
  }));

  // Map documents
  const documents = apiClaim.documents.map((doc) => ({
    name: `${doc.document_type}.pdf`,
    size: '1.2 MB', // Placeholder - you may need to fetch actual file sizes
  }));

  return {
    id: apiClaim.id.toString(),
    displayId: apiClaim.claim_number,
    patientName: getPatientName(),
    amount: apiClaim.total_claimed_amount,
    status: mapStatus(apiClaim.claim_status),
    date: formatShortDate(apiClaim.service_date_start),
    submittedDate: formatDate(apiClaim.createdAt),
    totalAmountClaimed: apiClaim.total_claimed_amount,
    totalAmountApproved: apiClaim.amount_approved || 0,
    amountPaid: apiClaim.amount_paid || 0,
    patientDetails: {
      name: getPatientName(),
      policyNumber: apiClaim.policy_id,
      provider: apiClaim.provider_id, // You may want to fetch provider name
    },
    claimedItems: claimedItems.length > 0 ? claimedItems : [
      {
        name: apiClaim.incident_description,
        dateOfService: formatDate(apiClaim.service_date_start),
        billed: apiClaim.total_claimed_amount,
        covered: apiClaim.eligible_amount || 0,
      },
    ],
    documents: documents.length > 0 ? documents : [
      {
        name: 'Claim Document.pdf',
        size: '1.2 MB',
      },
    ],
    memberId: apiClaim.member_id,
  };
};

export const mapApiClaimsToUiClaims = (apiClaims: ApiClaim[]): Claim[] => {
  return apiClaims.map(mapApiClaimToUiClaim);
};

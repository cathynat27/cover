import { useEffect, useState } from 'react';
import { claimsApi } from '../api/claims';
import { mapApiClaimToUiClaim } from '../utils/claims-mapper';
import { Claim } from '../types/claims';

export const useClaimDetails = (claimId: string | null) => {
  const [claim, setClaim] = useState<Claim | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchClaimDetails = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const apiClaim = await claimsApi.fetchClaimById(id);
      const mappedClaim = mapApiClaimToUiClaim(apiClaim);
      setClaim(mappedClaim);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch claim details');
      console.error('Error fetching claim details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (claimId) {
      fetchClaimDetails(claimId);
    } else {
      setClaim(null);
    }
  }, [claimId]);

  return {
    claim,
    loading,
    error,
    refetch: claimId ? () => fetchClaimDetails(claimId) : undefined,
  };
};

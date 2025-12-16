import { useEffect, useState } from 'react';
import { claimsApi } from '../api/claims';
import { mapApiClaimsToUiClaims } from '../utils/claims-mapper';
import { Claim } from '../types/claims';

export const useClaims = () => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClaims = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await claimsApi.fetchClaims();
      const mappedClaims = mapApiClaimsToUiClaims(response.data);
      setClaims(mappedClaims);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch claims');
      console.error('Error fetching claims:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  return {
    claims,
    loading,
    error,
    refetch: fetchClaims,
  };
};

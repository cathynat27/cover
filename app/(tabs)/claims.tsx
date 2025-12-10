import { ClaimDetails } from '@/src/components/claims/claim-details';
import { ClaimsHistory } from '@/src/components/claims/claims-history';
import { useClaimDetails } from '@/src/hooks/use-claim-details';
import { useClaims } from '@/src/hooks/use-claims';
import { Claim } from '@/src/types/claims';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

export default function ClaimsScreen() {
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const { claims, loading, error, refetch } = useClaims();
  const { 
    claim: selectedClaim, 
    loading: claimLoading, 
    error: claimError,
    refetch: refetchClaim 
  } = useClaimDetails(selectedClaimId);

  const handleClaimPress = (claim: Claim) => {
    setSelectedClaimId(claim.id);
  };

  const handleBack = () => {
    setSelectedClaimId(null);
  };

  return (
    <View style={styles.container}>
      {selectedClaimId ? (
        <ClaimDetails 
          claim={selectedClaim} 
          onBack={handleBack}
          loading={claimLoading}
          error={claimError}
          onRefresh={refetchClaim}
        />
      ) : (
        <ClaimsHistory 
          onClaimPress={handleClaimPress}
          claims={claims}
          loading={loading}
          error={error}
          onRefresh={refetch}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
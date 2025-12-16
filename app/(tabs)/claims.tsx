import { ClaimDetails } from '@/src/components/claims/claim-details';
import { ClaimsHistory } from '@/src/components/claims/claims-history';
import { useClaimDetails } from '@/src/hooks/use-claim-details';
import { useClaims } from '@/src/hooks/use-claims';
import { Claim } from '@/src/types/claims';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
    <SafeAreaView style={styles.container} edges={['top']}>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8', // Match the background color used in other screens
  },
});
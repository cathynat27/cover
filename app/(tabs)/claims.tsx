import { ClaimDetails } from '@/src/components/claims/claim-details';
import { ClaimsHistory } from '@/src/components/claims/claims-history';
import { Claim } from '@/src/types/claims';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

export default function ClaimsScreen() {
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);

  const handleClaimPress = (claim: Claim) => {
    setSelectedClaim(claim);
  };

  const handleBack = () => {
    setSelectedClaim(null);
  };

  return (
    <View style={styles.container}>
      {selectedClaim ? (
        <ClaimDetails claim={selectedClaim} onBack={handleBack} />
      ) : (
        <ClaimsHistory onClaimPress={handleClaimPress} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
import { IconSymbol } from '@/src/components/ui/icon-symbol';
import { Claim, ClaimStatus } from '@/src/types/claims';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface ClaimCardProps {
  claim: Claim;
  onPress: () => void;
}

export function ClaimCard({ claim, onPress }: ClaimCardProps) {
  const getStatusColor = (status: ClaimStatus) => {
    switch (status) {
      case 'Approved':
        return '#10B981';
      case 'Pending':
        return '#F59E0B';
      case 'Denied':
        return '#EF4444';
    }
  };

  const getStatusDotColor = (status: ClaimStatus) => {
    switch (status) {
      case 'Approved':
        return '#10B981';
      case 'Pending':
        return '#F59E0B';
      case 'Denied':
        return '#EF4444';
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.cardHeader}>
        <View style={styles.iconContainer}>
          <IconSymbol size={20} name="doc.text.fill" color="#4B5563" />
        </View>
        <View style={styles.cardContent}>
          <View style={styles.row}>
            <Text style={styles.claimId}>Claim ID: {claim.displayId}</Text>
            <Text style={styles.amount}>${claim.amount.toFixed(2)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.patientName}>{claim.patientName}</Text>
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: getStatusDotColor(claim.status) },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: getStatusColor(claim.status) },
                ]}
              >
                {claim.status}
              </Text>
            </View>
          </View>
          <Text style={styles.date}>{claim.date}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.7,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  claimId: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  patientName: {
    fontSize: 13,
    color: '#6B7280',
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

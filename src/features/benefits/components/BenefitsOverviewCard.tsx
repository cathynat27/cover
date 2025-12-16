/**
 * BenefitsOverviewCard Component
 * Displays the total benefits usage summary
 */

import { ThemedText } from '@/src/components/themed-text';
import { Colors } from '@/src/constants/theme';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { BenefitsOverviewCardProps } from '../types';
import { ProgressBar } from './ProgressBar';

export function BenefitsOverviewCard({ plan, onPress }: BenefitsOverviewCardProps) {
  const formatCurrency = (amount: number): string => {
    return `$${amount.toLocaleString()}`;
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={`${plan.name}, Total benefit usage ${formatCurrency(plan.totalUsed)} of ${formatCurrency(plan.totalLimit)}`}
      accessibilityHint={onPress ? "Double tap to view details" : undefined}
    >
      <ThemedText style={styles.planName}>{plan.name}</ThemedText>

      <View style={styles.usageRow}>
        <ThemedText style={styles.usageLabel}>Total Benefit Usage</ThemedText>
        <ThemedText style={styles.usageAmount}>
          {formatCurrency(plan.totalUsed)} / {formatCurrency(plan.totalLimit)}
        </ThemedText>
      </View>

      <ProgressBar
        used={plan.totalUsed}
        total={plan.totalLimit}
        color={Colors.light.tint}
        height={10}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  planName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    fontFamily: 'Manrope_700Bold',
  },
  usageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  usageLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'Manrope_400Regular',
  },
  usageAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.tint,
    fontFamily: 'Manrope_700Bold',
  },
});

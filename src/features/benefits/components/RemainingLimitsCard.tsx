/**
 * RemainingLimitsCard Component
 * Displays overall remaining benefits summary
 */

import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import { Colors } from '@/src/constants/theme';
import React from 'react';
import { StyleSheet } from 'react-native';
import { BenefitPlan } from '../types';
import { ProgressBar } from './ProgressBar';

interface RemainingLimitsCardProps {
  plan: BenefitPlan;
  lastUpdated?: string | null;
}

export function RemainingLimitsCard({ plan, lastUpdated }: RemainingLimitsCardProps) {
  const formatCurrency = (amount: number): string => {
    return `$${amount.toLocaleString()}`;
  };

  const formatLastUpdated = (): string => {
    if (!lastUpdated) return 'JUST NOW';

    const updateDate = new Date(lastUpdated);
    const now = new Date();
    const diffMs = now.getTime() - updateDate.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));

    if (diffMins < 1) return 'JUST NOW';
    if (diffMins < 60) return `${diffMins} MIN AGO`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} HR AGO`;

    return updateDate.toLocaleDateString();
  };

  return (
    <ThemedView
      style={styles.card}
      accessible={true}
      accessibilityRole="summary"
      accessibilityLabel={`Overall benefits remaining ${formatCurrency(plan.totalRemaining)} of ${formatCurrency(plan.totalLimit)}, Last updated ${formatLastUpdated()}`}
    >
      <ThemedText style={styles.title}>Benefits Breakdown</ThemedText>
      <ThemedText style={styles.subtitle}>
        This is a summary of your combined plan limits.
      </ThemedText>

      <ThemedView style={styles.amountRow}>
        <ThemedText style={styles.remainingAmount}>
          {formatCurrency(plan.totalRemaining)}
        </ThemedText>
        <ThemedText style={styles.totalAmount}>
          / {formatCurrency(plan.totalLimit)}
        </ThemedText>
      </ThemedView>

      <ProgressBar
        used={plan.totalUsed}
        total={plan.totalLimit}
        color={Colors.light.tint}
      />
    </ThemedView>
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
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
    fontFamily: 'Manrope_700Bold',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 12,
    fontFamily: 'Manrope_400Regular',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  remainingAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    fontFamily: 'Manrope_700Bold',
  },
  totalAmount: {
    fontSize: 18,
    color: '#6B7280',
    marginLeft: 4,
    fontFamily: 'Manrope_400Regular',
  },
  lastUpdated: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 12,
    letterSpacing: 0.5,
    fontFamily: 'Manrope_400Regular',
  },
});

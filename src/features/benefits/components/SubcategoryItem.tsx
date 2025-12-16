/**
 * SubcategoryItem Component
 * Displays a subcategory within a benefit category
 */

import { ThemedText } from '@/src/components/themed-text';
import { Colors } from '@/src/constants/theme';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BenefitSubcategory } from '../types';
import { ProgressBar } from './ProgressBar';

interface SubcategoryItemProps {
  subcategory: BenefitSubcategory;
  isLast?: boolean;
}

export function SubcategoryItem({ subcategory, isLast }: SubcategoryItemProps) {
  const formatCurrency = (amount: number): string => {
    return `$${amount.toLocaleString()}`;
  };

  return (
    <View
      style={[styles.container, !isLast && styles.borderBottom]}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={`${subcategory.name}, ${formatCurrency(subcategory.used)} used of ${formatCurrency(subcategory.limit)}, ${formatCurrency(subcategory.remaining)} remaining`}
    >
      <View style={styles.header}>
        <ThemedText style={styles.name}>{subcategory.name}</ThemedText>
        {subcategory.copay && (
          <ThemedText style={styles.copay}>{subcategory.copay}</ThemedText>
        )}
      </View>

      {subcategory.description && (
        <ThemedText style={styles.description}>{subcategory.description}</ThemedText>
      )}

      <View style={styles.usageRow}>
        <ThemedText style={styles.usageText}>
          {formatCurrency(subcategory.used)} used
        </ThemedText>
        <ThemedText style={styles.remainingText}>
          {formatCurrency(subcategory.remaining)} remaining
        </ThemedText>
      </View>

      <ProgressBar
        used={subcategory.used}
        total={subcategory.limit}
        color={Colors.light.tint}
        height={6}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    fontFamily: 'Manrope_700Bold',
  },
  copay: {
    fontSize: 13,
    color: Colors.light.tint,
    fontWeight: '500',
    fontFamily: 'Manrope_400Regular',
  },
  description: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
    fontFamily: 'Manrope_400Regular',
  },
  usageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  usageText: {
    fontSize: 13,
    color: '#6B7280',
    fontFamily: 'Manrope_400Regular',
  },
  remainingText: {
    fontSize: 13,
    color: Colors.light.tint,
    fontWeight: '500',
    fontFamily: 'Manrope_400Regular',
  },
});

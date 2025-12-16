/**
 * BenefitCategoryCard Component
 * Displays a single benefit category with usage progress
 */

import { ThemedText } from '@/src/components/themed-text';
import { Colors } from '@/src/constants/theme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { BenefitCategoryCardProps } from '../types';
import { CategoryIcon } from './CategoryIcon';
import { ProgressBar } from './ProgressBar';

export function BenefitCategoryCard({ category, onPress }: BenefitCategoryCardProps) {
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
      accessibilityLabel={`${category.name}, ${formatCurrency(category.used)} used of ${formatCurrency(category.limit)}, ${formatCurrency(category.remaining)} remaining`}
      accessibilityHint={onPress ? "Double tap to view details" : undefined}
    >
      <View style={styles.content}>
        <CategoryIcon icon={category.icon} size={22} />

        <View style={styles.details}>
          <View style={styles.header}>
            <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
            {onPress && (
              <MaterialIcons
                name="chevron-right"
                size={24}
                color="#9CA3AF"
                accessibilityElementsHidden={true}
              />
            )}
          </View>

          <ThemedText style={styles.usageText}>
            {formatCurrency(category.used)} used of {formatCurrency(category.limit)}
          </ThemedText>

          <ProgressBar
            used={category.used}
            total={category.limit}
            color={category.color || Colors.light.tint}
            height={6}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    fontFamily: 'Manrope_700Bold',
  },
  usageText: {
    fontSize: 13,
    color: '#6B7280',
    marginVertical: 6,
    fontFamily: 'Manrope_400Regular',
  },
});

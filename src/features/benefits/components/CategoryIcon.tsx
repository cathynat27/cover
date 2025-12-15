/**
 * CategoryIcon Component
 * Renders the appropriate icon for each benefit category
 */

import { Colors } from '@/src/constants/theme';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BenefitCategoryIcon } from '../types';

interface CategoryIconProps {
  icon: BenefitCategoryIcon;
  size?: number;
  color?: string;
  backgroundColor?: string;
}

// Map of category icons
const iconMap: Record<BenefitCategoryIcon, string> = {
  'medical-bag': 'medical-bag',
  'tooth-outline': 'tooth-outline',
  'eye-outline': 'eye-outline',
  'pill': 'pill',
  'spa': 'spa',
  'heart-pulse': 'heart-pulse',
  'hospital-box-outline': 'hospital-box-outline',
};

export function CategoryIcon({
  icon,
  size = 24,
  color = Colors.light.tint,
  backgroundColor = '#E8F4F5',
}: CategoryIconProps) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          width: size * 2,
          height: size * 2,
          borderRadius: size,
        }
      ]}
      accessibilityElementsHidden={true}
    >
      <MaterialCommunityIcons
        name={iconMap[icon] as any}
        size={size}
        color={color}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

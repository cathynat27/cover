/**
 * ProgressBar Component
 * Visualizes progress/usage with an animated bar
 */

import { Colors } from '@/src/constants/theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProgressBarProps } from '../types';

export function ProgressBar({
  used,
  total,
  color = Colors.light.tint,
  height = 5,
  showPercentage = false,
  accessibilityLabel,
}: ProgressBarProps) {
  const percentage = total > 0 ? Math.min((used / total) * 100, 100) : 0;
  const percentageText = `${Math.round(percentage)}%`;

  // Accessibility label
  const defaultAccessibilityLabel = `${used} of ${total} used, ${percentageText} complete`;
  const finalAccessibilityLabel = accessibilityLabel || defaultAccessibilityLabel;

  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityLabel={finalAccessibilityLabel}
      accessibilityRole="progressbar"
      accessibilityValue={{
        min: 0,
        max: 100,
        now: percentage,
        text: percentageText,
      }}
    >
      <View style={[styles.track, { height }]}>
        <View
          style={[
            styles.fill,
            {
              width: `${percentage}%`,
              backgroundColor: color,
              height,
            }
          ]}
        />
      </View>
      {showPercentage && (
        <Text style={styles.percentageText}>{percentageText}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  track: {
    width: '100%',
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 4,
  },
  percentageText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'right',
    fontFamily: 'Manrope_400Regular',
  },
});

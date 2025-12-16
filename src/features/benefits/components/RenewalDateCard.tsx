/**
 * RenewalDateCard Component
 * Displays policy renewal information with renewal action
 */

import { ThemedText } from '@/src/components/themed-text';
import { Colors } from '@/src/constants/theme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { RenewalCardProps } from '../types';

export function RenewalDateCard({
  renewal,
  onRenewPress,
  onSetReminderPress
}: RenewalCardProps) {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' }).toUpperCase();
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const getDaysText = (days: number): string => {
    if (days === 0) return 'Due today';
    if (days === 1) return 'Due in 1 day';
    if (days < 0) return `Overdue by ${Math.abs(days)} days`;
    return `Due in ${days} days`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Gradient Header - Using solid color fallback */}
        <View style={styles.gradientContainer}>
          <View style={styles.gradient} />
        </View>

        {/* Card Content */}
        <View style={styles.content}>
          <ThemedText style={styles.policyInfo}>
            {renewal.policyType} - {renewal.policyNumber}
          </ThemedText>
          <ThemedText style={styles.renewalTitle}>Your Policy Renewal</ThemedText>

          <View style={styles.divider} />

          <ThemedText
            style={styles.dateText}
            accessible={true}
            accessibilityRole="text"
            accessibilityLabel={`Renewal date ${formatDate(renewal.renewalDate)}`}
          >
            {formatDate(renewal.renewalDate)}
          </ThemedText>

          <ThemedText style={styles.daysText}>
            {getDaysText(renewal.daysUntilRenewal)}
          </ThemedText>
        </View>
      </View>

      {/* Action Buttons */}
      <TouchableOpacity
        style={styles.renewButton}
        onPress={onRenewPress}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Renew policy now"
      >
        <ThemedText style={styles.renewButtonText}>Renew Now</ThemedText>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.reminderButton}
        onPress={onSetReminderPress}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Set a reminder for policy renewal"
      >
        <MaterialIcons name="notifications-none" size={20} color="#1F2937" />
        <ThemedText style={styles.reminderButtonText}>Set a Reminder</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  gradientContainer: {
    height: 140,
    overflow: 'hidden',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  gradient: {
    flex: 1,
    backgroundColor: Colors.light.tint,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  policyInfo: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
    fontFamily: 'Manrope_400Regular',
  },
  renewalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    fontFamily: 'Manrope_700Bold',
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 12,
    borderStyle: 'dashed',
  },
  dateText: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.light.tint,
    marginBottom: 4,
    fontFamily: 'Manrope_700Bold',
  },
  daysText: {
    fontSize: 15,
    color: '#6B7280',
    fontFamily: 'Manrope_400Regular',
  },
  renewButton: {
    backgroundColor: Colors.light.tint,
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  renewButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Manrope_700Bold',
  },
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginTop: 8,
  },
  reminderButtonText: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 6,
    fontFamily: 'Manrope_400Regular',
  },
});

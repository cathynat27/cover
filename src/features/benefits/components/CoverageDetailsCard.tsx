/**
 * CoverageDetailsCard Component
 * Displays policy coverage details like copays and deductibles
 */

import { ThemedText } from '@/src/components/themed-text';
import { Colors } from '@/src/constants/theme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { BenefitPlan, PolicyDocument } from '../types';

interface CoverageDetailsCardProps {
  plan: BenefitPlan;
  onViewIdCard?: () => void;
  onDocumentPress?: (document: PolicyDocument) => void;
  onFindProviderPress?: () => void;
}

export function CoverageDetailsCard({
  plan,
  onViewIdCard,
  onDocumentPress,
  onFindProviderPress,
}: CoverageDetailsCardProps) {
  const formatCurrency = (amount: number): string => {
    return `$${amount.toLocaleString()}`;
  };

  const getDocumentIcon = (type: PolicyDocument['type']): string => {
    switch (type) {
      case 'summary': return 'description';
      case 'id_card': return 'badge';
      case 'policy': return 'article';
      default: return 'insert-drive-file';
    }
  };

  return (
    <View style={styles.container}>
      {/* Member Info Card */}
      <View style={styles.memberCard}>
        <View style={styles.memberInfo}>
          <ThemedText style={styles.memberName}>{plan.memberName}</ThemedText>
          <ThemedText style={styles.policyNumber}>
            Policy No. {plan.policyNumber}
          </ThemedText>
          <ThemedText style={styles.effectiveDates}>
            Effective: {plan.effectiveDate} - {plan.endDate}
          </ThemedText>
        </View>

        <TouchableOpacity
          style={styles.viewIdButton}
          onPress={onViewIdCard}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="View ID Card"
        >
          <ThemedText style={styles.viewIdButtonText}>View ID Card</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Coverage Benefits Section */}
      <ThemedText style={styles.sectionTitle}>Health Coverage Benefits</ThemedText>
      <View style={styles.benefitsCard}>
        <View style={styles.benefitRow}>
          <ThemedText style={styles.benefitLabel}>Doctor Visits</ThemedText>
          <ThemedText style={styles.benefitValue}>
            {plan.coverageDetails.doctorVisitsCopay}
          </ThemedText>
        </View>

        <View style={[styles.benefitRow, styles.altRow]}>
          <ThemedText style={styles.benefitLabel}>Prescriptions</ThemedText>
          <ThemedText style={styles.benefitValue}>
            {plan.coverageDetails.prescriptionsCopay}
          </ThemedText>
        </View>

        <View style={styles.benefitRow}>
          <ThemedText style={styles.benefitLabel}>Individual Deductible</ThemedText>
          <ThemedText style={styles.benefitValue}>
            {formatCurrency(plan.coverageDetails.individualDeductible)}
          </ThemedText>
        </View>

        <View style={[styles.benefitRow, styles.altRow]}>
          <ThemedText style={styles.benefitLabel}>Out-of-Pocket Max</ThemedText>
          <ThemedText style={styles.benefitValue}>
            {formatCurrency(plan.coverageDetails.outOfPocketMax)}
          </ThemedText>
        </View>
      </View>

      {/* Policy Documents Section */}
      <ThemedText style={styles.sectionTitle}>Policy Documents</ThemedText>
      <View style={styles.documentsCard}>
        {plan.policyDocuments.map((doc, index) => (
          <TouchableOpacity
            key={doc.id}
            style={[
              styles.documentRow,
              index % 2 === 1 && styles.altRow,
            ]}
            onPress={() => onDocumentPress?.(doc)}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={`Open ${doc.name}`}
          >
            <MaterialIcons
              name={getDocumentIcon(doc.type) as any}
              size={22}
              color={Colors.light.tint}
            />
            <ThemedText style={styles.documentName}>{doc.name}</ThemedText>
            <MaterialIcons name="chevron-right" size={22} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Find Provider Button */}
      <TouchableOpacity
        style={styles.findProviderButton}
        onPress={onFindProviderPress}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Find a healthcare provider"
      >
        <ThemedText style={styles.findProviderText}>Find Provider</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  memberCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  memberInfo: {
    marginBottom: 12,
  },
  memberName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
    fontFamily: 'Manrope_700Bold',
  },
  policyNumber: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
    fontFamily: 'Manrope_400Regular',
  },
  effectiveDates: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'Manrope_400Regular',
  },
  viewIdButton: {
    backgroundColor: '#E8F4F5',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewIdButtonText: {
    color: Colors.light.tint,
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'Manrope_700Bold',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 4,
    fontFamily: 'Manrope_700Bold',
  },
  benefitsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  benefitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  altRow: {
    backgroundColor: '#F9FAFB',
  },
  benefitLabel: {
    fontSize: 15,
    color: '#4B5563',
    fontFamily: 'Manrope_400Regular',
  },
  benefitValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    fontFamily: 'Manrope_700Bold',
  },
  documentsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  documentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  documentName: {
    flex: 1,
    fontSize: 15,
    color: '#4B5563',
    marginLeft: 12,
    fontFamily: 'Manrope_400Regular',
  },
  findProviderButton: {
    backgroundColor: Colors.light.tint,
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  findProviderText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Manrope_700Bold',
  },
});

import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface CoverCardProps {
  coverName: string;
  policyNumber: string;
  memberName: string;
  memberId: string;
  endDate: string;
  totalLimit: number;
  totalRemaining: number;
  onPress: () => void;
}

export const CoverCard: React.FC<CoverCardProps> = ({
  coverName,
  policyNumber,
  memberName,
  memberId,
  endDate,
  totalLimit,
  totalRemaining,
  onPress,
}) => {
  const percentageUsed = ((totalLimit - totalRemaining) / totalLimit) * 100;
  // const isExpiringSoon = new Date(endDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // const formatDate = (dateString: string) => {
  //   return new Date(dateString).toLocaleDateString('en-UG', {
  //     year: 'numeric',
  //     month: 'short',
  //     day: 'numeric',
  //   });
  // };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={styles.container}
    >
      <LinearGradient
        colors={['#275B62', '#3A7A83']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="health-and-safety" size={20} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.coverName}>{coverName}</Text>
              <Text style={styles.policyNumber}>Policy: {policyNumber}</Text>
            </View>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="rgba(255, 255, 255, 0.8)" />
        </View>

        {/* Member Info */}
        <View style={styles.memberInfo}>
          <View style={styles.memberRow}>
            <MaterialIcons name="person" size={16} color="rgba(255, 255, 255, 0.9)" />
            <Text style={styles.memberText}>{memberName}</Text>
          </View>
          <View style={styles.memberRow}>
            <MaterialIcons name="badge" size={16} color="rgba(255, 255, 255, 0.9)" />
            <Text style={styles.memberText}>ID: {memberId}</Text>
          </View>
        </View>

        {/* Coverage Progress */}
        <View style={styles.coverageSection}>
          <View style={styles.coverageHeader}>
            <Text style={styles.coverageLabel}>Coverage Used</Text>
            <Text style={styles.coveragePercentage}>{percentageUsed.toFixed(0)}%</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: `${percentageUsed}%` }]} />
          </View>
          <View style={styles.limitsRow}>
            <Text style={styles.limitText}>Remaining: {formatCurrency(totalRemaining)}</Text>
            <Text style={styles.limitText}>Total: {formatCurrency(totalLimit)}</Text>
          </View>
        </View>

        {/* Expiry Date */}
        {/* <View style={styles.footer}>
          <View style={[styles.expiryBadge, isExpiringSoon && styles.expiryBadgeWarning]}>
            <MaterialIcons
              name={isExpiringSoon ? "warning" : "event"}
              size={14}
              color={isExpiringSoon ? "#F59E0B" : "rgba(255, 255, 255, 0.9)"}
            />
            <Text style={[styles.expiryText, isExpiringSoon && styles.expiryTextWarning]}>
              {isExpiringSoon ? "Expires Soon: " : "Valid until: "}{formatDate(endDate)}
            </Text>
          </View>
        </View> */}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 20,
    shadowColor: '#275B62',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  gradient: {
    borderRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 35,
    height: 35,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  coverName: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
    color: '#FFFFFF',
  },
  policyNumber: {
    fontSize: 10,
    fontFamily: 'Manrope_400Regular',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  memberInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  memberText: {
    fontSize: 13,
    fontFamily: 'PlayfairDisplay_400Regular',
    color: 'rgba(255, 255, 255, 0.95)',
  },
  coverageSection: {
    // marginBottom: 16,
  },
  coverageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  coverageLabel: {
    fontSize: 13,
    fontFamily: 'PlayfairDisplay_400Regular',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  coveragePercentage: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    color: '#FFFFFF',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  limitsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  limitText: {
    fontSize: 11,
    fontFamily: 'PlayfairDisplay_400Regular',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expiryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  expiryBadgeWarning: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
  },
  expiryText: {
    fontSize: 12,
    fontFamily: 'Manrope_600SemiBold',
    color: 'rgba(255, 255, 255, 0.95)',
  },
  expiryTextWarning: {
    color: '#FCD34D',
  },
});

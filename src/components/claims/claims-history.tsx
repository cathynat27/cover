import { ClaimCard } from '@/src/components/claims/claim-card';
import { IconSymbol } from '@/src/components/ui/icon-symbol';
import { Claim, ClaimStatus } from '@/src/types/claims';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

interface ClaimsHistoryProps {
  onClaimPress: (claim: Claim) => void;
  claims: Claim[];
  loading: boolean;
  error: string | null;
  onRefresh?: () => void;
}

export function ClaimsHistory({ onClaimPress, claims, loading, error, onRefresh }: ClaimsHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'All' | ClaimStatus>('All');

  const filters: Array<'All' | ClaimStatus> = ['All', 'Approved', 'Pending', 'Denied'];

  const filteredClaims = claims.filter((claim) => {
    const matchesSearch =
      claim.displayId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.patientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || claim.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Claims History</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <IconSymbol size={18} name="magnifyingglass" color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by Claim ID, Patient Name..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {filters.map((filter) => (
          <Pressable
            key={filter}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === filter && styles.filterTextActive,
              ]}
            >
              {filter}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.claimsList}
        contentContainerStyle={styles.claimsListContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#275B62" />
            <Text style={styles.loadingText}>Loading claims...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <IconSymbol size={48} name="exclamationmark.triangle" color="#EF4444" />
            <Text style={styles.errorText}>{error}</Text>
            {onRefresh && (
              <Pressable style={styles.retryButton} onPress={onRefresh}>
                <Text style={styles.retryButtonText}>Retry</Text>
              </Pressable>
            )}
          </View>
        ) : filteredClaims.length === 0 ? (
          <View style={styles.emptyContainer}>
            <IconSymbol size={48} name="doc.text" color="#9CA3AF" />
            <Text style={styles.emptyText}>No claims found</Text>
          </View>
        ) : (
          filteredClaims.map((claim) => (
            <ClaimCard
              key={claim.id}
              claim={claim}
              onPress={() => onClaimPress(claim)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: '#111827',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
    color: '#111827',
  },
  filterContainer: {
    backgroundColor: '#FFFFFF',
    maxHeight: 60,
  },
  filterContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: '#275B62',
  },
  filterText: {
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
    color: '#6B7280',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontFamily: 'Manrope_700Bold',
  },
  claimsList: {
    flex: 1,
  },
  claimsListContent: {
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    color: '#9CA3AF',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    color: '#6B7280',
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  errorText: {
    marginTop: 16,
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    color: '#EF4444',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#275B62',
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    color: '#FFFFFF',
  },
});

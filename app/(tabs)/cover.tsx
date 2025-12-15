/**
 * Cover Tab Screen
 * Entry point for benefits/coverage management
 */

import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import SafeArea from '@/src/components/ui/safeArea';
import { Colors } from '@/src/constants/theme';
import {
  BenefitCategoryCard,
  BenefitsProvider,
  ErrorState,
  LoadingState,
  RemainingLimitsCard,
  useBenefits,
} from '@/src/features/benefits';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';


function CoverContent() {
  const router = useRouter();
  const {
    plan,
    hasCover,
    isLoading,
    error,
    lastUpdated,
    loadBenefits,
    refreshBenefits
  } = useBenefits();

  useEffect(() => {
    loadBenefits();
  }, [loadBenefits]);

  const handleCategoryPress = (categoryId: string) => {
    router.push(`/benefits/category/${categoryId}` as any);
  };

  const handleViewBreakdown = () => {
    router.push('/benefits/breakdown' as any);
  };

  const handleViewRenewal = () => {
    router.push('/benefits/renewal' as any);
  };

  const handleViewCoverage = () => {
    router.push('/benefits/coverage' as any);
  };

  const handleRefresh = () => {
    refreshBenefits();
  };

  const handleAddCover = () => {
    // TODO: Navigate to add cover flow or show modal
    console.log('Add Cover pressed');
    // router.push('/add-cover' as any);
  };

  if (isLoading && !plan) {
    return (
      <SafeArea style={styles.safeArea}>
        <ThemedView style={styles.container}>
          <LoadingState />
        </ThemedView>
      </SafeArea>
    );
  }

  // Show "No Cover" state with Add Cover button
  if (!hasCover && !plan) {
    return (
      <ThemedView style={styles.container}>
        <SafeArea style={styles.safeArea}>
          <View style={styles.noCoverContainer}>
            <MaterialIcons name="folder-open" size={80} color="#D1D5DB" />
            <ThemedText style={styles.noCoverTitle}>No Cover Found</ThemedText>
            <ThemedText style={styles.noCoverMessage}>
              You don&apos;t have an active cover yet. Add a cover to start managing your benefits.
            </ThemedText>
            <TouchableOpacity
              style={styles.addCoverButton}
              onPress={handleAddCover}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel="Add cover to start managing benefits"
            >
              <MaterialIcons name="add" size={24} color="#FFFFFF" />
              <ThemedText style={styles.addCoverButtonText}>Add Cover</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.refreshButton}
              onPress={handleRefresh}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel="Refresh to check for cover"
            >
              <MaterialIcons name="refresh" size={20} color={Colors.light.tint} />
              <ThemedText style={styles.refreshButtonText}>Refresh</ThemedText>
            </TouchableOpacity>
          </View>
        </SafeArea>
      </ThemedView>
    );
  }

  if (error && !plan) {
    return (
      <ThemedView style={styles.container}>
        <SafeArea style={styles.safeArea}>
          <ErrorState message={error} onRetry={handleRefresh} />
        </SafeArea>
      </ThemedView>
    );
  }

  if (!plan) {
    return (
      <ThemedView style={styles.container}>
        <SafeArea style={styles.safeArea}>
          <ErrorState
            message="No benefits data available. Please try again."
            onRetry={handleRefresh}
          />
        </SafeArea>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeArea style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={handleRefresh}
              tintColor={Colors.light.tint}
              colors={[Colors.light.tint]}
            />
          }
        >
          {/* Overall Benefits Remaining Card */}
          <RemainingLimitsCard plan={plan} lastUpdated={lastUpdated} />

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={handleViewCoverage}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel="View coverage details"
            >
              <MaterialIcons name="description" size={20} color={Colors.light.tint} />
              <ThemedText style={styles.quickActionText}>Coverage</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={handleViewRenewal}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel="View renewal date"
            >
              <MaterialIcons name="event" size={20} color={Colors.light.tint} />
              <ThemedText style={styles.quickActionText}>Renewal</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={handleViewBreakdown}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel="View full breakdown"
            >
              <MaterialIcons name="pie-chart" size={20} color={Colors.light.tint} />
              <ThemedText style={styles.quickActionText}>Breakdown</ThemedText>
            </TouchableOpacity>
          </View>

          {/* Category Breakdown */}
          <View style={styles.categoriesSection}>
            {plan.categories.map((category) => (
              <BenefitCategoryCard
                key={category.id}
                category={category}
                onPress={() => handleCategoryPress(category.id)}
              />
            ))}
          </View>
        </ScrollView>
      </SafeArea>
    </ThemedView>
  );
}

export default function CoverScreen() {
  return (
    <BenefitsProvider useMockData={true}>
      <CoverContent />
    </BenefitsProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: '#F3F4F6',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  profileButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionButton: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  quickActionText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  categoriesSection: {
    marginTop: 8,
  },
  // No Cover State Styles
  noCoverContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    backgroundColor: '#F3F4F6',
  },
  noCoverTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 24,
    marginBottom: 12,
  },
  noCoverMessage: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  addCoverButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.light.tint,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    minWidth: 200,
  },
  addCoverButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  refreshButtonText: {
    fontSize: 14,
    color: Colors.light.tint,
    marginLeft: 6,
  },
});

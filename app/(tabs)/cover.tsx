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
import NoCoverUI from '@/src/features/benefits/components/NoCoverUI';
import QuickActionButton from '@/src/features/benefits/components/QuickActionButton';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCategoryPress = useCallback((categoryId: string) => {
    router.push(`/benefits/category/${categoryId}` as any);
  }, [router]);

  const handleViewBreakdown = useCallback(() => {
    router.push('/benefits/breakdown' as any);
  }, [router]);

  const handleViewRenewal = useCallback(() => {
    router.push('/benefits/renewal' as any);
  }, [router]);

  const handleViewCoverage = useCallback(() => {
    router.push('/benefits/coverage' as any);
  }, [router]);

  const handleRefresh = useCallback(() => {
    refreshBenefits();
  }, [refreshBenefits]);

  if (isLoading && !plan) {
    return (
      <SafeArea>
        <ThemedView style={styles.container}>
          <LoadingState />
        </ThemedView>
      </SafeArea>
    );
  }

  if (!hasCover && !plan) {
    return (
      <SafeArea>
        <NoCoverUI />
      </SafeArea>
    );
  }

  if (error && !plan) {
    return (
      <SafeArea>
        <ErrorState message={error} onRetry={handleRefresh} />
      </SafeArea>
    );
  }

  if (!plan) {
    return (
      <SafeArea>
        <ErrorState
          message="No benefits data available. Please try again."
          onRetry={handleRefresh}
        />
      </SafeArea>
    );
  }

  return (
    <SafeArea>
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
        <ThemedView style={styles.mainCardWrapper}>
          <RemainingLimitsCard plan={plan} lastUpdated={lastUpdated} />
        </ThemedView>

        {/* Quick Actions with Enhanced Design */}
        <ThemedView style={styles.quickActionsContainer}>
          <QuickActionButton
            icon="description"
            label="Coverage"
            onPress={handleViewCoverage}
          />
          <QuickActionButton
            icon="event"
            label="Renewal"
            onPress={handleViewRenewal}
          />
          <QuickActionButton
            icon="pie-chart"
            label="Breakdown"
            onPress={handleViewBreakdown}
          />
        </ThemedView>

        {/* Category Breakdown with Stagger Animation */}
        <ThemedView style={styles.categoriesSection}>
          <ThemedText style={styles.sectionTitle}>Coverage Details</ThemedText>
          {plan.categories.map((category, index) => (
            <CategoryCardWrapper
              key={category.id}
              category={category}
              index={index}
              onPress={() => handleCategoryPress(category.id)}
            />
          ))}
        </ThemedView>
      </ScrollView>
    </SafeArea>
  );
}

// Memoized Category Card with Animation
const CategoryCardWrapper = React.memo(({ category, index, onPress }: any) => {
  return (
    <BenefitCategoryCard
      category={category}
      onPress={onPress}
    />
  );
});

CategoryCardWrapper.displayName = 'CategoryCardWrapper';

export default function CoverScreen() {
  return (
    <BenefitsProvider useMockData={false}>
      <CoverContent />
    </BenefitsProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  mainCardWrapper: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  categoriesSection: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    paddingHorizontal: 4,
    fontFamily: 'Manrope_700Bold',
  },
});
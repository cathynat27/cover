import { CoverCard } from '@/src/components/shared/CoverCard';
import { LinkMoreCoversButton } from '@/src/components/shared/LinkMoreCoversButton';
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
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Animated,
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

  // State to track which view to show: 'covers' or 'benefits'
  const [currentView, setCurrentView] = useState<'covers' | 'benefits'>('covers');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedCover, setSelectedCover] = useState<string | null>(null); // For future multi-cover support

  // Animation for view transitions
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadBenefits();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCategoryPress = useCallback((categoryId: string) => {
    router.push(`/benefits/category/${categoryId}` as any);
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

  const handleLinkMoreCovers = useCallback(() => {
    router.push('/link-cover' as any);
  }, [router]);

  const handleCoverPress = useCallback((coverId: string) => {
    setSelectedCover(coverId);

    // Animate transition to benefits view
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      setCurrentView('benefits');
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    });
  }, [fadeAnim]);

  const handleBackToCovers = useCallback(() => {
    // Animate transition back to covers view
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      setCurrentView('covers');
      setSelectedCover(null);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    });
  }, [fadeAnim]);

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

  // Show Covers List View
  if (currentView === 'covers') {
    return (
      <SafeArea>
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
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
            {/* Header */}
            <View style={styles.headerContainer}>
              <ThemedText style={styles.headerTitle}>My Insurance Covers</ThemedText>
              <ThemedText style={styles.headerSubtitle}>
                Tap on a cover to view benefits and details
              </ThemedText>
            </View>

            {/* Cover Cards - For now showing the single plan as a card */}
            <CoverCard
              coverName={plan.name}
              policyNumber={plan.policyNumber}
              memberName={plan.memberName}
              memberId={plan.memberId}
              endDate={plan.endDate}
              totalLimit={plan.totalLimit}
              totalRemaining={plan.totalRemaining}
              onPress={() => handleCoverPress(plan.id)}
            />

            {/* Link More Covers Button */}
            <LinkMoreCoversButton
              onPress={handleLinkMoreCovers}
              hasCovers={true}
            />

            {/* Info Section */}
            <View style={styles.infoSection}>
              <View style={styles.infoCard}>
                <MaterialIcons name="info-outline" size={20} color="#275B62" />
                <ThemedText style={styles.infoText}>
                  You can link multiple insurance covers to your account
                </ThemedText>
              </View>
            </View>
          </ScrollView>
        </Animated.View>
      </SafeArea>
    );
  }

  // Show Benefits Detail View
  return (
    <SafeArea>
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        {/* Back Button Header */}
        <View style={styles.benefitsHeader}>
          <TouchableOpacity
            onPress={handleBackToCovers}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <MaterialIcons name="arrow-back" size={24} color="#275B62" />
            <ThemedText style={styles.backButtonText}>My Covers</ThemedText>
          </TouchableOpacity>
        </View>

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
      </Animated.View>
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
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Manrope_700Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: 'Manrope_500Medium',
    color: '#6B7280',
  },
  infoSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F4F5',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Manrope_500Medium',
    color: '#275B62',
    lineHeight: 18,
  },
  benefitsHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backButtonText: {
    fontSize: 16,
    fontFamily: 'Manrope_600SemiBold',
    color: '#275B62',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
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
    color: '#1F2937',
    marginBottom: 12,
    paddingHorizontal: 4,
    fontFamily: 'Manrope_700Bold',
  },
});
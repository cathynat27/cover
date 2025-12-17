import { CoverCard } from '@/src/components/shared/CoverCard';
import { LinkMoreCoversButton } from '@/src/components/shared/LinkMoreCoversButton';
import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import { LogoFull } from '@/src/components/ui/LogoFull';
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
import { fetchAllCovers } from '@/src/features/benefits/api';
import NoCoverUI from '@/src/features/benefits/components/NoCoverUI';
import QuickActionButton from '@/src/features/benefits/components/QuickActionButton';
import { BenefitPlan } from '@/src/features/benefits/types';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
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
  const [selectedCover, setSelectedCover] = useState<BenefitPlan | null>(null);
  const [allCovers, setAllCovers] = useState<BenefitPlan[]>([]);
  const [isLoadingCovers, setIsLoadingCovers] = useState(false);

  // Animation for view transitions
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadBenefits();
    loadAllCovers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadAllCovers = useCallback(async () => {
    try {
      setIsLoadingCovers(true);
      const covers = await fetchAllCovers();
      setAllCovers(covers);
    } catch (err) {
      console.error('Error loading covers:', err);
    } finally {
      setIsLoadingCovers(false);
    }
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

  const handleRefresh = useCallback(async () => {
    refreshBenefits();
    await loadAllCovers();
  }, [refreshBenefits, loadAllCovers]);

  const handleLinkMoreCovers = useCallback(() => {
    router.push('/link-cover' as any);
  }, [router]);

  const handleCoverPress = useCallback((cover: BenefitPlan) => {
    setSelectedCover(cover);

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

  // Show covers list if we have multiple covers or if we're in covers view
  const coversToDisplay = allCovers.length > 0 ? allCovers : (plan ? [plan] : []);
  const hasAnyCovers = coversToDisplay.length > 0;

  if (!hasCover && !hasAnyCovers) {
    return (
      <SafeArea>
        <NoCoverUI />
      </SafeArea>
    );
  }

  if (error && !hasAnyCovers) {
    return (
      <SafeArea>
        <ErrorState message={error} onRetry={handleRefresh} />
      </SafeArea>
    );
  }

  if (!hasAnyCovers) {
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
                refreshing={isLoading || isLoadingCovers}
                onRefresh={handleRefresh}
                tintColor={Colors.light.tint}
                colors={[Colors.light.tint]}
              />
            }
          >
            {/* HEADER*/}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <LogoFull width={110} height={35} />
              </View>

              <View style={styles.headerRight}>
                <TouchableOpacity>
                  <Ionicons name="notifications-outline" size={24} color="#374151" />
                </TouchableOpacity>
                <View style={styles.avatar} />
              </View>
            </View>

            {/* Info Section */}
            <View style={styles.infoSection}>
              <View style={styles.infoCard}>
                <MaterialIcons name="info-outline" size={20} color="#275B62" />
                <ThemedText style={styles.infoText}>
                  You can link multiple insurance covers to your account
                </ThemedText>
              </View>
            </View>

            {/* Cover Cards - Display all covers */}
            {coversToDisplay.map((cover) => (
              <CoverCard
                key={cover.id}
                coverName={cover.name}
                policyNumber={cover.policyNumber}
                memberName={cover.memberName}
                memberId={cover.memberId}
                endDate={cover.endDate}
                totalLimit={cover.totalLimit}
                totalRemaining={cover.totalRemaining}
                onPress={() => handleCoverPress(cover)}
              />
            ))}

            {/* Link More Covers Button */}
            <LinkMoreCoversButton
              onPress={handleLinkMoreCovers}
              hasCovers={hasAnyCovers}
            />
          </ScrollView>
        </Animated.View>
      </SafeArea>
    );
  }

  // Show Benefits Detail View - use selected cover or first cover
  const displayPlan = selectedCover || coversToDisplay[0];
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
            <ThemedText style={styles.backButtonText}>Plan breakdown</ThemedText>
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
          <RemainingLimitsCard plan={displayPlan} lastUpdated={lastUpdated} />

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
            {displayPlan.categories.map((category, index) => (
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
  header: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    // Adjust if needed
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    // paddingBottom: 16,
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
    fontFamily: 'Manrope_400Regular',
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
    fontFamily: 'Manrope_700Bold',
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
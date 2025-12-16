/**
 * Benefits Breakdown Screen
 * Displays category-by-category breakdown of benefits usage
 */

import { Colors } from '@/src/constants/theme';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  BenefitCategoryCard,
  BenefitsOverviewCard,
  ScreenWrapper,
} from '../components';
import { useBenefits } from '../context/BenefitsContext';

export function BenefitsBreakdownScreen() {
  const router = useRouter();
  const {
    plan,
    isLoading,
    error,
    loadBenefits,
    refreshBenefits
  } = useBenefits();

  useEffect(() => {
    loadBenefits();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  const handleGoBack = () => {
    router.back();
  };

  const handleCategoryPress = (categoryId: string) => {
    router.push(`/benefits/category/${categoryId}` as any);
  };

  const handleRefresh = () => {
    refreshBenefits();
  };

  return (
    <ScreenWrapper
      isLoading={isLoading}
      error={error}
      hasData={!!plan}
      onRetry={handleRefresh}
      title="Benefits Breakdown"
      showBackButton={true}
      onBackPress={handleGoBack}
      useSafeArea={true}
    >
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
        {plan && (
          <>
            {/* Plan Overview Card */}
            <BenefitsOverviewCard plan={plan} />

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
          </>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  profileButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  categoriesSection: {
    marginTop: 8,
  },
});

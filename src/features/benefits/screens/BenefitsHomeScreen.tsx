/**
 * Benefits Home Screen (Summary / My Limits)
 * Displays overall benefits summary and category breakdown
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
  RemainingLimitsCard,
  ScreenWrapper,
} from '../components';
import { useBenefits } from '../context/BenefitsContext';

export function BenefitsHomeScreen() {
  const router = useRouter();
  const {
    plan,
    isLoading,
    error,
    lastUpdated,
    loadBenefits,
    refreshBenefits
  } = useBenefits();

  useEffect(() => {
    loadBenefits();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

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
      title="My Limits"
      showProfileButton={true}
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
            {/* Overall Benefits Remaining Card */}
            <RemainingLimitsCard plan={plan} lastUpdated={lastUpdated} />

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

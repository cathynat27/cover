/**
 * Category Detail Screen
 * Displays detailed breakdown of a specific benefit category
 */

import { ThemedText } from '@/src/components/themed-text';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  CategoryIcon,
  ProgressBar,
  ScreenWrapper,
  SubcategoryItem,
} from '../components';
import { useBenefits } from '../context/BenefitsContext';

export function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plan, isLoading, error, getCategoryById, loadBenefits } = useBenefits();

  useEffect(() => {
    if (!plan) {
      loadBenefits();
    }
  }, [plan, loadBenefits]);

  const category = id ? getCategoryById(id) : undefined;

  const formatCurrency = (amount: number): string => {
    return `$${amount.toLocaleString()}`;
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper
      isLoading={isLoading}
      error={error || (!category ? 'Category not found' : null)}
      hasData={!!category}
      onRetry={() => loadBenefits()}
      title={category?.name || 'Category Details'}
      showBackButton={true}
      onBackPress={handleGoBack}
      loadingVariant="category"
      useSafeArea={true}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {category && (
          <>
            {/* Category Overview Card */}
            <View style={styles.overviewCard}>
              <View style={styles.categoryHeader}>
                <CategoryIcon icon={category.icon} size={28} />
                <View style={styles.categoryInfo}>
                  <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
                  <ThemedText style={styles.usageText}>
                    {formatCurrency(category.used)} used of {formatCurrency(category.limit)}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <ThemedText style={styles.statValue}>{formatCurrency(category.used)}</ThemedText>
                  <ThemedText style={styles.statLabel}>Used</ThemedText>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <ThemedText style={[styles.statValue, styles.remainingValue]}>
                    {formatCurrency(category.remaining)}
                  </ThemedText>
                  <ThemedText style={styles.statLabel}>Remaining</ThemedText>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <ThemedText style={styles.statValue}>{formatCurrency(category.limit)}</ThemedText>
                  <ThemedText style={styles.statLabel}>Total Limit</ThemedText>
                </View>
              </View>

              <ProgressBar
                used={category.used}
                total={category.limit}
                height={10}
              />
            </View>

            {/* Subcategories */}
            {category.subcategories && category.subcategories.length > 0 && (
              <>
                <ThemedText style={styles.sectionTitle}>Breakdown</ThemedText>
                <View style={styles.subcategoriesCard}>
                  {category.subcategories.map((subcategory, index) => (
                    <SubcategoryItem
                      key={subcategory.id}
                      subcategory={subcategory}
                      isLast={index === category.subcategories!.length - 1}
                    />
                  ))}
                </View>
              </>
            )}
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
  overviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryInfo: {
    marginLeft: 12,
  },
  categoryName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  usageText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  remainingValue: {
    color: '#3B82F6',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
    marginLeft: 20,
  },
  subcategoriesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
});

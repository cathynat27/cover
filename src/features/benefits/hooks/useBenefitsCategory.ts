/**
 * useBenefitsCategory Hook
 * Convenient hook for working with a specific benefit category
 */

import { useMemo } from 'react';
import { useBenefits } from '../context/BenefitsContext';
import { BenefitCategory } from '../types';

interface UseBenefitsCategoryResult {
  category: BenefitCategory | undefined;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useBenefitsCategory(categoryId: string): UseBenefitsCategoryResult {
  const { isLoading, error, getCategoryById, refreshBenefits } = useBenefits();
  
  const category = useMemo(() => {
    return getCategoryById(categoryId);
  }, [categoryId, getCategoryById]);

  return {
    category,
    isLoading,
    error,
    refresh: refreshBenefits,
  };
}

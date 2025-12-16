/**
 * Benefits API Module
 * Handles all API calls related to benefits management
 */

import { coverApi } from '@/src/api/coverApi';
import { BenefitCategory, BenefitPlan } from '../types';

/**
 * Fetch user's benefits plan from cover summary
 */
export async function fetchBenefitsPlan(userId?: string): Promise<BenefitPlan> {
  try {
    const response = await coverApi.getSummary();
    
    const normalized = normalizeCoverSummaryData(response);

    return normalized;
  } catch (error: any) {
    // Check if it's a "no cover" error first (avoid logging these as errors)
    if (error.message?.includes('No active cover') || error.message?.includes('No active member')) {
      throw new Error('No cover found');
    }
    
    throw new Error(error.message || 'Failed to load benefits. Please try again.');
  }
}

/**
 * Fetch specific benefit category details
 */
export async function fetchBenefitCategory(categoryId: string): Promise<BenefitCategory> {
  try {
    const response = await coverApi.getBenefitsByCategory(categoryId);
    return normalizeCategoryData(response);
  } catch (error) {
    console.error('Error fetching benefit category:', error);
    throw new Error('Failed to load category details. Please try again.');
  }
}

/**
 * Fetch policy renewal information
 */
export async function fetchPolicyRenewal(policyId?: string): Promise<any> {
  try {
    const response = await coverApi.getRenewal();
    return response;
  } catch (error) {
    console.error('Error fetching policy renewal:', error);
    throw new Error('Failed to load renewal information. Please try again.');
  }
}

/**
 * Normalize cover summary data from backend API format to app format
 */
function normalizeCoverSummaryData(data: any): BenefitPlan {
  const { cover, benefitsSummary, categories, renewalInfo } = data;
  
  return {
    id: cover.id?.toString() || '1',
    name: cover.planName || 'Health Plan',
    policyNumber: cover.policyNumber || '',
    memberId: '', // Not provided in summary endpoint
    memberName: '', // Not provided in summary endpoint
    effectiveDate: cover.startDate || '',
    endDate: cover.endDate || '',
    totalLimit: benefitsSummary?.totalLimit || 0,
    totalUsed: benefitsSummary?.totalUsed || 0,
    totalRemaining: benefitsSummary?.totalRemaining || 0,
    categories: normalizeCategories(categories || []),
    coverageDetails: {
      doctorVisitsCopay: '$25 Copay', // Default values
      prescriptionsCopay: '$15 Copay (Generic)',
      individualDeductible: 0,
      outOfPocketMax: benefitsSummary?.totalLimit || 0,
    },
    policyDocuments: [], // Not provided in summary endpoint
    renewal: renewalInfo ? {
      renewalDate: renewalInfo.renewalDate || renewalInfo.nextRenewalDate || '',
      daysUntilRenewal: renewalInfo.daysUntilRenewal || 0,
      policyNumber: cover.policyNumber || '',
      policyType: cover.planName || 'Health Plan',
      isExpiringSoon: (renewalInfo.daysUntilRenewal || 0) <= 30,
    } : {
      renewalDate: cover.endDate || '',
      daysUntilRenewal: calculateDaysUntilRenewal(cover.endDate),
      policyNumber: cover.policyNumber || '',
      policyType: cover.planName || 'Health Plan',
      isExpiringSoon: calculateDaysUntilRenewal(cover.endDate) <= 30,
    },
  };
}

/**
 * Normalize category data from backend response
 */
function normalizeCategoryData(data: any): BenefitCategory {
  const { category } = data;
  
  const iconMap: Record<string, any> = {
    'medical': 'medical-bag',
    'dental': 'tooth-outline',
    'vision': 'eye-outline',
    'prescription': 'pill',
    'wellness': 'spa',
    'paramedical': 'heart-pulse',
  };
  
  return {
    id: category.id?.toString() || '1',
    name: category.name || 'Category',
    icon: iconMap[category.code?.toLowerCase()] || 'medical-bag',
    limit: category.totalLimit || 0,
    used: category.usedAmount || 0,
    remaining: category.remainingAmount || 0,
    color: '#275B62',
  };
}

/**
 * Normalize benefit categories from backend format
 */
function normalizeCategories(categories: any[]): BenefitCategory[] {
  const iconMap: Record<string, any> = {
    'inpatient': 'medical-bag',
    'outpatient': 'hospital-box-outline',
    'dental': 'tooth-outline',
    'vision': 'eye-outline',
    'prescription': 'pill',
    'wellness': 'spa',
    'paramedical': 'heart-pulse',
  };

  const colorMap: Record<string, string> = {
    'inpatient': '#275B62',
    'outpatient': '#156c88',
    'dental': '#192F47',
    'vision': '#275B62',
    'prescription': '#156c88',
    'wellness': '#192F47',
    'paramedical': '#275B62',
  };

  return categories.map((category: any) => {
    const code = category.code?.toLowerCase() || '';
    const name = category.name || 'Category';
    
    return {
      id: category.id?.toString() || Math.random().toString(),
      name: name,
      icon: iconMap[code] || 'medical-bag',
      limit: category.totalLimit || 0,
      used: category.usedAmount || 0,
      remaining: category.remainingAmount || 0,
      color: colorMap[code] || '#275B62',
    };
  });
}

/**
 * Calculate days until renewal
 */
function calculateDaysUntilRenewal(dateString: string): number {
  if (!dateString) return 0;
  
  const renewalDate = new Date(dateString);
  const today = new Date();
  const diffTime = renewalDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return Math.max(0, diffDays);
}

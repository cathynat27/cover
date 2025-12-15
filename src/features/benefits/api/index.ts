/**
 * Benefits API Module
 * Handles all API calls related to benefits management
 */

import { apiClient } from '@/src/api/client';
import { BenefitCategory, BenefitPlan, BenefitsApiResponse } from '../types';

// API endpoints
const ENDPOINTS = {
  BENEFITS: 'api/benefits',
  BENEFIT_CATEGORIES: 'api/benefit-categories',
  BENEFIT_DETAILS: (id: string) => `api/benefits/${id}`,
  POLICY_RENEWAL: 'api/policy-renewal',
};

/**
 * Fetch user's benefits plan
 */
export async function fetchBenefitsPlan(userId?: string): Promise<BenefitPlan> {
  try {
    const endpoint = userId 
      ? `${ENDPOINTS.BENEFITS}?userId=${userId}`
      : ENDPOINTS.BENEFITS;
    
    const response = await apiClient(endpoint) as BenefitsApiResponse;
    return normalizeBenefitsData(response.data);
  } catch (error) {
    console.error('Error fetching benefits plan:', error);
    throw new Error('Failed to load benefits. Please try again.');
  }
}

/**
 * Fetch specific benefit category details
 */
export async function fetchBenefitCategory(categoryId: string): Promise<BenefitCategory> {
  try {
    const response = await apiClient(`${ENDPOINTS.BENEFIT_CATEGORIES}/${categoryId}`);
    return response.data;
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
    const endpoint = policyId 
      ? `${ENDPOINTS.POLICY_RENEWAL}?policyId=${policyId}`
      : ENDPOINTS.POLICY_RENEWAL;
    
    const response = await apiClient(endpoint);
    return response.data;
  } catch (error) {
    console.error('Error fetching policy renewal:', error);
    throw new Error('Failed to load renewal information. Please try again.');
  }
}

/**
 * Normalize benefits data from Strapi API format
 */
function normalizeBenefitsData(data: any): BenefitPlan {
  // Handle Strapi's nested data structure
  const attributes = data.attributes || data;
  
  return {
    id: data.id?.toString() || attributes.id?.toString() || '1',
    name: attributes.name || 'Health Plan',
    policyNumber: attributes.policyNumber || '',
    memberId: attributes.memberId || '',
    memberName: attributes.memberName || '',
    effectiveDate: attributes.effectiveDate || '',
    endDate: attributes.endDate || '',
    totalLimit: attributes.totalLimit || 0,
    totalUsed: attributes.totalUsed || 0,
    totalRemaining: attributes.totalRemaining || (attributes.totalLimit - attributes.totalUsed) || 0,
    categories: normalizeCategories(attributes.categories || []),
    coverageDetails: {
      doctorVisitsCopay: attributes.coverageDetails?.doctorVisitsCopay || '$25 Copay',
      prescriptionsCopay: attributes.coverageDetails?.prescriptionsCopay || '$15 Copay (Generic)',
      individualDeductible: attributes.coverageDetails?.individualDeductible || 0,
      outOfPocketMax: attributes.coverageDetails?.outOfPocketMax || 0,
      familyDeductible: attributes.coverageDetails?.familyDeductible,
      familyOutOfPocketMax: attributes.coverageDetails?.familyOutOfPocketMax,
    },
    policyDocuments: normalizeDocuments(attributes.policyDocuments || []),
    renewal: {
      renewalDate: attributes.renewal?.renewalDate || attributes.endDate || '',
      daysUntilRenewal: calculateDaysUntilRenewal(attributes.renewal?.renewalDate || attributes.endDate),
      policyNumber: attributes.policyNumber || '',
      policyType: attributes.name || 'Health Plan',
      isExpiringSoon: calculateDaysUntilRenewal(attributes.renewal?.renewalDate || attributes.endDate) <= 30,
    },
  };
}

/**
 * Normalize benefit categories
 */
function normalizeCategories(categories: any[]): BenefitCategory[] {
  const iconMap: Record<string, any> = {
    'Medical': 'medical-bag',
    'Dental': 'tooth-outline',
    'Vision': 'eye-outline',
    'Prescription Drugs': 'pill',
    'Wellness & Extras': 'spa',
    'Paramedical': 'heart-pulse',
  };

  const colorMap: Record<string, string> = {
    'Medical': '#275B62',
    'Dental': '#275B62',
    'Vision': '#275B62',
    'Prescription Drugs': '#275B62',
    'Wellness & Extras': '#275B62',
    'Paramedical': '#275B62',
  };

  return categories.map((category: any) => {
    const attrs = category.attributes || category;
    return {
      id: category.id?.toString() || attrs.id?.toString() || Math.random().toString(),
      name: attrs.name || 'Category',
      icon: iconMap[attrs.name] || 'medical-bag',
      limit: attrs.limit || 0,
      used: attrs.used || 0,
      remaining: attrs.remaining || (attrs.limit - attrs.used) || 0,
      color: colorMap[attrs.name] || '#275B62',
      subcategories: attrs.subcategories?.map((sub: any) => ({
        id: sub.id?.toString() || Math.random().toString(),
        name: sub.name || '',
        limit: sub.limit || 0,
        used: sub.used || 0,
        remaining: sub.remaining || (sub.limit - sub.used) || 0,
        copay: sub.copay,
        description: sub.description,
      })),
    };
  });
}

/**
 * Normalize policy documents
 */
function normalizeDocuments(documents: any[]): any[] {
  return documents.map((doc: any) => ({
    id: doc.id?.toString() || Math.random().toString(),
    name: doc.name || 'Document',
    type: doc.type || 'other',
    url: doc.url,
  }));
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

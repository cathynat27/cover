/**
 * Benefits Module Types
 * Defines all TypeScript types for the benefits management feature
 */

// Category icons mapping
export type BenefitCategoryIcon = 
  | 'medical-bag'
  | 'tooth-outline'
  | 'eye-outline'
  | 'pill'
  | 'spa'
  | 'heart-pulse'
  | 'hospital-box-outline';

// Benefit category type
export interface BenefitCategory {
  id: string;
  name: string;
  icon: BenefitCategoryIcon;
  limit: number;
  used: number;
  remaining: number;
  color: string;
  subcategories?: BenefitSubcategory[];
}

// Subcategory within a benefit
export interface BenefitSubcategory {
  id: string;
  name: string;
  limit: number;
  used: number;
  remaining: number;
  copay?: string;
  description?: string;
}

// Coverage details
export interface CoverageDetails {
  doctorVisitsCopay: string;
  prescriptionsCopay: string;
  individualDeductible: number;
  outOfPocketMax: number;
  familyDeductible?: number;
  familyOutOfPocketMax?: number;
}

// Policy document
export interface PolicyDocument {
  id: string;
  name: string;
  type: 'summary' | 'id_card' | 'policy' | 'other';
  url?: string;
}

// Policy renewal information
export interface PolicyRenewal {
  renewalDate: string;
  daysUntilRenewal: number;
  policyNumber: string;
  policyType: string;
  isExpiringSoon: boolean;
}

// User's benefit plan
export interface BenefitPlan {
  id: string;
  name: string;
  policyNumber: string;
  memberId: string;
  memberName: string;
  effectiveDate: string;
  endDate: string;
  totalLimit: number;
  totalUsed: number;
  totalRemaining: number;
  categories: BenefitCategory[];
  coverageDetails: CoverageDetails;
  policyDocuments: PolicyDocument[];
  renewal: PolicyRenewal;
}

// Benefits state for context
export interface BenefitsState {
  plan: BenefitPlan | null;
  hasCover: boolean; // Indicates if user has a cover (folder exists)
  isLoading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

// API response types
export interface BenefitsApiResponse {
  data: BenefitPlan;
  meta?: {
    timestamp: string;
  };
}

// Benefits context actions
export type BenefitsAction =
  | { type: 'FETCH_BENEFITS_START' }
  | { type: 'FETCH_BENEFITS_SUCCESS'; payload: BenefitPlan }
  | { type: 'FETCH_BENEFITS_ERROR'; payload: string }
  | { type: 'FETCH_NO_COVER' } // When user doesn't have a cover
  | { type: 'REFRESH_BENEFITS' }
  | { type: 'CLEAR_BENEFITS' };

// Props for components
export interface BenefitCategoryCardProps {
  category: BenefitCategory;
  onPress?: () => void;
}

export interface BenefitsOverviewCardProps {
  plan: BenefitPlan;
  onPress?: () => void;
}

export interface ProgressBarProps {
  used: number;
  total: number;
  color?: string;
  height?: number;
  showPercentage?: boolean;
  accessibilityLabel?: string;
}

export interface RenewalCardProps {
  renewal: PolicyRenewal;
  onRenewPress?: () => void;
  onSetReminderPress?: () => void;
}

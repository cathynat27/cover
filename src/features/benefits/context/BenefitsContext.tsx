/**
 * Benefits Context
 * Global state management for benefits data using React Context
 */

import React, { createContext, ReactNode, useCallback, useContext, useReducer } from 'react';
import { fetchBenefitsPlan } from '../api';
import { mockBenefitsPlan, SIMULATE_NO_COVER } from '../api/mock-data';
import { BenefitPlan, BenefitsAction, BenefitsState } from '../types';

// Initial state
const initialState: BenefitsState = {
  plan: null,
  hasCover: false, // No cover by default
  isLoading: false,
  error: null,
  lastUpdated: null,
};

// Reducer function
function benefitsReducer(state: BenefitsState, action: BenefitsAction): BenefitsState {
  switch (action.type) {
    case 'FETCH_BENEFITS_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'FETCH_BENEFITS_SUCCESS':
      return {
        ...state,
        plan: action.payload,
        hasCover: true, // User has a cover with benefits
        isLoading: false,
        error: null,
        lastUpdated: new Date().toISOString(),
      };
    case 'FETCH_BENEFITS_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case 'FETCH_NO_COVER':
      return {
        ...state,
        plan: null,
        hasCover: false, // No cover linked
        isLoading: false,
        error: null,
        lastUpdated: new Date().toISOString(),
      };
    case 'REFRESH_BENEFITS':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'CLEAR_BENEFITS':
      return initialState;
    default:
      return state;
  }
}

// Context interface
interface BenefitsContextType extends BenefitsState {
  loadBenefits: (userId?: string) => Promise<void>;
  refreshBenefits: (userId?: string) => Promise<void>;
  clearBenefits: () => void;
  getCategoryById: (categoryId: string) => BenefitPlan['categories'][0] | undefined;
}

// Create context
const BenefitsContext = createContext<BenefitsContextType | undefined>(undefined);

// Cache duration in milliseconds (5 minutes)
const CACHE_DURATION = 5 * 60 * 1000;

// Provider component
interface BenefitsProviderProps {
  children: ReactNode;
  useMockData?: boolean;
}

export function BenefitsProvider({ children, useMockData = true }: BenefitsProviderProps) {
  const [state, dispatch] = useReducer(benefitsReducer, initialState);

  // Check if cache is still valid
  const isCacheValid = useCallback((): boolean => {
    if (!state.lastUpdated) return false;
    const lastUpdate = new Date(state.lastUpdated).getTime();
    const now = Date.now();
    return (now - lastUpdate) < CACHE_DURATION;
  }, [state.lastUpdated]);

  // Load benefits data
  const loadBenefits = useCallback(async (userId?: string) => {
    // Return cached data if valid
    if (isCacheValid() && state.plan) {
      return;
    }

    dispatch({ type: 'FETCH_BENEFITS_START' });

    try {
      let plan: BenefitPlan;

      if (useMockData) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Check if simulating "no cover" state
        if (SIMULATE_NO_COVER) {
          dispatch({ type: 'FETCH_NO_COVER' });
          return;
        }

        plan = mockBenefitsPlan;

        // Check if the plan is null or empty (no cover)
        if (!plan || !plan.id) {
          dispatch({ type: 'FETCH_NO_COVER' });
          return;
        }
      } else {
        plan = await fetchBenefitsPlan(userId);

        // Check if the plan is null or empty (no cover)
        if (!plan || !plan.id) {
          dispatch({ type: 'FETCH_NO_COVER' });
          return;
        }
      }

      dispatch({ type: 'FETCH_BENEFITS_SUCCESS', payload: plan });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load benefits';

      // Check if error indicates no cover (e.g., 404 or specific error message)
      if (errorMessage.includes('No cover found') || errorMessage.includes('404')) {
        dispatch({ type: 'FETCH_NO_COVER' });
      } else {
        dispatch({ type: 'FETCH_BENEFITS_ERROR', payload: errorMessage });
      }
    }
  }, [isCacheValid, state.plan, useMockData]);

  // Force refresh benefits data (bypass cache)
  const refreshBenefits = useCallback(async (userId?: string) => {
    dispatch({ type: 'REFRESH_BENEFITS' });

    try {
      let plan: BenefitPlan;

      if (useMockData) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Check if simulating "no cover" state
        if (SIMULATE_NO_COVER) {
          dispatch({ type: 'FETCH_NO_COVER' });
          return;
        }

        plan = mockBenefitsPlan;

        // Check if the plan is null or empty (no cover)
        if (!plan || !plan.id) {
          dispatch({ type: 'FETCH_NO_COVER' });
          return;
        }
      } else {
        plan = await fetchBenefitsPlan(userId);

        // Check if the plan is null or empty (no cover)
        if (!plan || !plan.id) {
          dispatch({ type: 'FETCH_NO_COVER' });
          return;
        }
      }

      dispatch({ type: 'FETCH_BENEFITS_SUCCESS', payload: plan });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to refresh benefits';

      // Check if error indicates no cover (e.g., 404 or specific error message)
      if (errorMessage.includes('No cover found') || errorMessage.includes('404')) {
        dispatch({ type: 'FETCH_NO_COVER' });
      } else {
        dispatch({ type: 'FETCH_BENEFITS_ERROR', payload: errorMessage });
      }
    }
  }, [useMockData]);

  // Clear benefits data
  const clearBenefits = useCallback(() => {
    dispatch({ type: 'CLEAR_BENEFITS' });
  }, []);

  // Get category by ID helper
  const getCategoryById = useCallback((categoryId: string) => {
    return state.plan?.categories.find(cat => cat.id === categoryId);
  }, [state.plan]);

  const value: BenefitsContextType = {
    ...state,
    loadBenefits,
    refreshBenefits,
    clearBenefits,
    getCategoryById,
  };

  return (
    <BenefitsContext.Provider value={value}>
      {children}
    </BenefitsContext.Provider>
  );
}

// Custom hook to use benefits context
export function useBenefits(): BenefitsContextType {
  const context = useContext(BenefitsContext);

  if (context === undefined) {
    throw new Error('useBenefits must be used within a BenefitsProvider');
  }

  return context;
}

// Export the context for testing
export { BenefitsContext };

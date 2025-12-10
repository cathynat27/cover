import { apiClient } from './client';
import { ApiClaim, ApiClaimsResponse } from '../types/claims';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:1337/api';

export const claimsApi = {
  async fetchClaims(): Promise<ApiClaimsResponse> {
    const response = await fetch(`${API_BASE_URL}/claims`);
    if (!response.ok) {
      throw new Error(`Failed to fetch claims: ${response.statusText}`);
    }
    return response.json();
  },

  async fetchClaimById(id: string): Promise<ApiClaim> {
    const response = await fetch(`${API_BASE_URL}/claims/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch claim: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data;
  },
};

import Constants from 'expo-constants';
import { ApiClaim, ApiClaimsResponse } from '../types/claims';

// const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;
const DEFAULT_API_URL = 'http://192.168.100.218:1337';

const API_BASE_URL = Constants.expoConfig?.extra?.API_BASE_URL || DEFAULT_API_URL;

export const claimsApi = {
  async fetchClaims(): Promise<ApiClaimsResponse> {
    console.log('Fetching claims from:', `${API_BASE_URL}/api/claims`);
    const response = await fetch(`${API_BASE_URL}/api/claims`);
    if (!response.ok) {
      throw new Error(`Failed to fetch claims: ${response.statusText}`);
    }
    return response.json();
  },

  async fetchClaimById(id: string): Promise<ApiClaim> {
    console.log('Fetching claim from:', `${API_BASE_URL}/api/claims/${id}`);
    const response = await fetch(`${API_BASE_URL}/api/claims/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch claim: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data;
  },

  async downloadClaimSummary(claimId: string): Promise<string> {
    const url = `${API_BASE_URL}/api/claims/${claimId}/download`;
    console.log('Downloading claim summary from:', url);
    return url;
  },
};

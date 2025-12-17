import { apiClient } from "./client";

// Cover API endpoints
export const coverApi = {
  getSummary: async () => {
    return apiClient('/cover/summary', {
      method: 'GET',
    });
  },
  listCovers: async () => {
    return apiClient('/cover/list', {
      method: 'GET',
    });
  },
  getBenefits: async () => {
    return apiClient('/cover/benefits', {
      method: 'GET',
    });
  },
  getBenefitsByCategory: async (categoryId: string) => {
    return apiClient(`/cover/benefits/${categoryId}`, {
      method: 'GET',
    });
  },
  getRenewal: async () => {
    return apiClient('/cover/renewal', {
      method: 'GET',
    });
  },
  linkCover: async (coverData: {
    insuranceCode: string;
    memberNumber: string;
    phoneNumber: string;
    country: string;
    isDemoMode?: boolean;
  }) => {
    return apiClient('/cover/link', {
      method: 'POST',
      body: JSON.stringify(coverData),
    });
  },
};
import { apiClient } from "./client";

// Cover API endpoints
export const coverApi = {
  getSummary: async () => {
    return apiClient('api/cover/summary', {
      method: 'GET',
    });
  },
  getBenefits: async () => {
    return apiClient('api/cover/benefits', {
      method: 'GET',
    });
  },
  getBenefitsByCategory: async (categoryId: string) => {
    return apiClient(`api/cover/benefits/${categoryId}`, {
      method: 'GET',
    });
  },
  getRenewal: async () => {
    return apiClient('api/cover/renewal', {
      method: 'GET',
    });
  },
  linkCover: async (coverData: {
    insuranceCode: string;
    memberNumber: string;
    phoneNumber: string;
    country: string;
  }) => {
    return apiClient('api/cover/link', {
      method: 'POST',
      body: JSON.stringify(coverData),
    });
  },
};
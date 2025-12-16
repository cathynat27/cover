import Constants from "expo-constants";
import { storage } from "../utils/storage";

// Use the LAN IP for physical devices
// const DEFAULT_API_URL = 'http://localhost:1337/';
const DEFAULT_API_URL = 'https://bfcd7168cf23.ngrok-free.app';

const BASE_URL = Constants.expoConfig?.extra?.API_BASE_URL || DEFAULT_API_URL;

export const apiClient = async (endpoint: string, options: RequestInit = {},  skipAuth = false) => {
  const url = `${BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  console.log(`Making request to: ${url}`);
  
  try {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (!skipAuth) {
    const token = await storage.getToken();
    if (token) {
      (headers as any)["Authorization"] = `Bearer ${token}`;
    }
  }

    const response = await fetch(url, {
      headers,
      ...options,
    });

    // Check if response is JSON before parsing
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      throw new Error("Server returned non-JSON response. Is the backend running?");
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.error?.message || "An error occurred");
    }
    
    return data;
  } catch (error: any) {
    // Provide more helpful error messages
    if (error.message?.includes("JSON Parse error")) {
      throw new Error("Unable to connect to server. Please check if the backend is running.");
    }
    if (error.message?.includes("Network request failed")) {
      throw new Error("Network error. Please check your connection.");
    }
    
    // Don't log "no cover" errors as they're expected states
    if (!error.message?.includes("No active member") && !error.message?.includes("No active cover")) {
      console.error("API Request Error:", error);
    }
    
    throw error;
  }
};

export const authApi = {
  register: async (userData: any) => {
    // First, register with just the required fields
    const { username, email, password, firstName, lastName, phoneNumber } = userData;
    
    const basicUserData = {
      username,
      email,
      password,
    };
    
    const response = await apiClient('/api/auth/local/register', {
      method: 'POST',
      body: JSON.stringify(basicUserData),
    }, true); // Skip auth for registration

    // Then update the user with additional fields if registration was successful
    if (response.jwt && response.user) {
      try {
        const updateUrl = `${BASE_URL}/api/users/${response.user.id}`;
        const updateResponse = await fetch(updateUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${response.jwt}`,
          },
          body: JSON.stringify({
            firstName,
            lastName,
            phoneNumber,
          }),
        });
        
        if (!updateResponse.ok) {
          const errorData = await updateResponse.json();
          console.log('Update failed:', errorData);
        }
      } catch (error) {
        console.log('Could not update additional fields:', error);
      }
    }
    
    return response;
  },
  login: async (credentials: any) => {
    return apiClient('/api/auth/local', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }, true);
  }
};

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


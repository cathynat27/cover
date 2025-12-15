import Constants from "expo-constants";
import { storage } from "../utils/storage";

// Use the LAN IP for physical devices
const DEFAULT_API_URL = 'http://192.168.100.211:1337';

const BASE_URL = Constants.expoConfig?.extra?.API_BASE_URL || DEFAULT_API_URL;

export const apiClient = async (endpoint: string, options: RequestInit = {}, skipAuth = false) => {
  const url = `${BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  console.log(`Making request to: ${url}`);
  
  try {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    // Only add auth token if not skipping auth and token exists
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

    const data = await response.json();

    if (!response.ok) {
      console.error("API Error Response:", data);
      throw new Error(data?.error?.message || "An error occurred");
    }
    
    return data;
  } catch (error) {
    console.error("API Request Error:", error);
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
    
    console.log('Registration request data:', JSON.stringify(basicUserData, null, 2));
    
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
    });
  },
  updateUser: async (userId: number, userData: any) => {
    return apiClient(`/api/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },
  getMe: async () => {
    return apiClient('/api/users/me');
  }
};


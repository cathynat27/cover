import Constants from "expo-constants";
import { Platform } from "react-native";

// Use 10.0.2.2 for Android Emulator, localhost for iOS/Web
const DEFAULT_API_URL = Platform.OS === 'android' 
  ? 'http://10.0.2.2:1337' 
  : 'http://localhost:1337';

const BASE_URL = Constants.expoConfig?.extra?.API_BASE_URL || DEFAULT_API_URL;

export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  console.log(`Making request to: ${url}`);
  
  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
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
    return apiClient('/api/auth/local/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
  login: async (credentials: any) => {
    return apiClient('/api/auth/local', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }
};


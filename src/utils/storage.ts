import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';
const BIOMETRICS_KEY = 'biometrics_enabled';
const BIOMETRIC_CREDENTIALS_KEY = 'biometric_credentials';
const ONBOARDING_COMPLETED_KEY = 'onboarding_completed';

// SecureStore is not supported on web, so we need a fallback or conditional logic
const isWeb = Platform.OS === 'web';

export const storage = {
  saveToken: async (token: string) => {
    if (isWeb) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      await SecureStore.setItemAsync(TOKEN_KEY, token);
    }
  },

  getToken: async () => {
    if (isWeb) {
      return localStorage.getItem(TOKEN_KEY);
    } else {
      return await SecureStore.getItemAsync(TOKEN_KEY);
    }
  },

  removeToken: async () => {
    if (isWeb) {
      localStorage.removeItem(TOKEN_KEY);
    } else {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    }
  },

  saveUser: async (user: any) => {
    const jsonValue = JSON.stringify(user);
    if (isWeb) {
      localStorage.setItem(USER_KEY, jsonValue);
    } else {
      await SecureStore.setItemAsync(USER_KEY, jsonValue);
    }
  },

  getUser: async () => {
    let jsonValue;
    if (isWeb) {
      jsonValue = localStorage.getItem(USER_KEY);
    } else {
      jsonValue = await SecureStore.getItemAsync(USER_KEY);
    }
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  },

  removeUser: async () => {
    if (isWeb) {
      localStorage.removeItem(USER_KEY);
    } else {
      await SecureStore.deleteItemAsync(USER_KEY);
    }
  },

  setBiometricsEnabled: async (enabled: boolean) => {
    const value = JSON.stringify(enabled);
    if (isWeb) {
      localStorage.setItem(BIOMETRICS_KEY, value);
    } else {
      await SecureStore.setItemAsync(BIOMETRICS_KEY, value);
    }
  },

  isBiometricsEnabled: async () => {
    let value;
    if (isWeb) {
      value = localStorage.getItem(BIOMETRICS_KEY);
    } else {
      value = await SecureStore.getItemAsync(BIOMETRICS_KEY);
    }
    return value === 'true';
  },

  saveBiometricCredentials: async (email: string, password: string) => {
    const credentials = JSON.stringify({ email, password });
    if (isWeb) {
      localStorage.setItem(BIOMETRIC_CREDENTIALS_KEY, credentials);
    } else {
      await SecureStore.setItemAsync(BIOMETRIC_CREDENTIALS_KEY, credentials);
    }
  },

  getBiometricCredentials: async () => {
    let credentials;
    if (isWeb) {
      credentials = localStorage.getItem(BIOMETRIC_CREDENTIALS_KEY);
    } else {
      credentials = await SecureStore.getItemAsync(BIOMETRIC_CREDENTIALS_KEY);
    }
    return credentials ? JSON.parse(credentials) : null;
  },

  removeBiometricCredentials: async () => {
    if (isWeb) {
      localStorage.removeItem(BIOMETRIC_CREDENTIALS_KEY);
    } else {
      await SecureStore.deleteItemAsync(BIOMETRIC_CREDENTIALS_KEY);
    }
  },

  setOnboardingCompleted: async (completed: boolean) => {
    const value = JSON.stringify(completed);
    if (isWeb) {
      localStorage.setItem(ONBOARDING_COMPLETED_KEY, value);
    } else {
      await SecureStore.setItemAsync(ONBOARDING_COMPLETED_KEY, value);
    }
  },

  isOnboardingCompleted: async () => {
    let value;
    if (isWeb) {
      value = localStorage.getItem(ONBOARDING_COMPLETED_KEY);
    } else {
      value = await SecureStore.getItemAsync(ONBOARDING_COMPLETED_KEY);
    }
    return value === 'true';
  },
  
  clearAll: async () => {
    if (isWeb) {
      localStorage.clear();
    } else {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      await SecureStore.deleteItemAsync(USER_KEY);
    }
  }
};

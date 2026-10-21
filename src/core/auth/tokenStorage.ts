import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ACCESS_TOKEN_KEY = 'uhia_access_token';
const REFRESH_TOKEN_KEY = 'uhia_refresh_token';

// In-memory cache for fast sync access during API calls
let inMemoryAccessToken: string | null = null;
let inMemoryRefreshToken: string | null = null;

async function safeSetItem(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, value);
    }
    return;
  }
  await SecureStore.setItemAsync(key, value, {
    keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
  });
}

async function safeGetItem(key: string): Promise<string | null> {
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(key);
    }
    return null;
  }
  return await SecureStore.getItemAsync(key);
}

async function safeDeleteItem(key: string): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(key);
    }
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export const tokenStorage = {
  getAccessToken(): string | null {
    return inMemoryAccessToken;
  },

  async getStoredAccessToken(): Promise<string | null> {
    if (inMemoryAccessToken) return inMemoryAccessToken;
    const token = await safeGetItem(ACCESS_TOKEN_KEY);
    inMemoryAccessToken = token;
    return token;
  },

  async getRefreshToken(): Promise<string | null> {
    if (inMemoryRefreshToken) return inMemoryRefreshToken;
    const token = await safeGetItem(REFRESH_TOKEN_KEY);
    inMemoryRefreshToken = token;
    return token;
  },

  async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
    inMemoryAccessToken = accessToken;
    inMemoryRefreshToken = refreshToken;
    await Promise.all([
      safeSetItem(ACCESS_TOKEN_KEY, accessToken),
      safeSetItem(REFRESH_TOKEN_KEY, refreshToken),
    ]);
  },

  async updateTokens(accessToken: string, refreshToken: string): Promise<void> {
    await this.saveTokens(accessToken, refreshToken);
  },

  async clearTokens(): Promise<void> {
    inMemoryAccessToken = null;
    inMemoryRefreshToken = null;
    await Promise.all([
      safeDeleteItem(ACCESS_TOKEN_KEY),
      safeDeleteItem(REFRESH_TOKEN_KEY),
    ]);
  },
};

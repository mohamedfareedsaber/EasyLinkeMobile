import { env } from '@/core/config/env';
import { tokenStorage } from '@/core/auth/tokenStorage';

export interface ApiResponse<T = unknown> {
  succeeded: boolean;
  message: string;
  data: T;
  errors: string[] | null;
}

export class ApiError extends Error {
  status: number;
  errors: string[] | null;

  constructor(message: string, status: number, errors: string[] | null = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

type RequestOptions = RequestInit & {
  skipAuth?: boolean;
  params?: Record<string, string | number | boolean | undefined | null>;
};

// Callback to invoke when authentication expires permanently
let onUnauthorizedCallback: (() => void) | null = null;

export function setOnUnauthorizedCallback(cb: () => void) {
  onUnauthorizedCallback = cb;
}

// Single active refresh promise to prevent race conditions
let refreshPromise: Promise<string | null> | null = null;

async function refreshAuthTokens(): Promise<string | null> {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    try {
      const currentRefreshToken = await tokenStorage.getRefreshToken();
      if (!currentRefreshToken || currentRefreshToken === 'demo-refresh-token') {
        throw new Error('No refresh token available');
      }

      const response = await fetch(
        `${env.apiBaseUrl}/api/v1/patient-app/auth/refresh`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ refreshToken: currentRefreshToken }),
        }
      );

      const json = (await response.json().catch(() => null)) as ApiResponse<{
        accessToken: string;
        refreshToken: string;
      }> | null;

      if (!response.ok || !json?.succeeded || !json.data?.accessToken) {
        throw new Error(json?.message || 'فشلت جلسة التجديد');
      }

      // Immediately save newly issued tokens (old refresh token is invalidated)
      await tokenStorage.updateTokens(
        json.data.accessToken,
        json.data.refreshToken
      );

      return json.data.accessToken;
    } catch {
      const isDemo =
        (await tokenStorage.getStoredAccessToken()) === 'demo-session-token';
      if (!isDemo) {
        await tokenStorage.clearTokens();
        if (onUnauthorizedCallback) {
          onUnauthorizedCallback();
        }
      }
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const { skipAuth = false, params, ...fetchOptions } = options;

  let url = endpoint.startsWith('http')
    ? endpoint
    : `${env.apiBaseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString;
    }
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(fetchOptions.headers as Record<string, string>),
  };

  if (!skipAuth) {
    const accessToken = await tokenStorage.getStoredAccessToken();
    if (accessToken === 'demo-session-token') {
      throw new ApiError('جلسة تجريبية (Demo Session)', 401);
    }
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }
  }

  let response = await fetch(url, {
    ...fetchOptions,
    headers,
  });

  // Handle 401 Unauthorized with token refresh and automatic retry
  if (response.status === 401 && !skipAuth) {
    const newAccessToken = await refreshAuthTokens();
    if (newAccessToken) {
      headers.Authorization = `Bearer ${newAccessToken}`;
      response = await fetch(url, {
        ...fetchOptions,
        headers,
      });
    } else {
      throw new ApiError('انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجددًا', 401);
    }
  }

  let json: ApiResponse<T> | null = null;
  try {
    json = await response.json();
  } catch {
    // Non-JSON response
  }

  if (!response.ok) {
    const errorMessage =
      json?.message ||
      (response.status === 429
        ? 'طلبات كثيرة، يرجى الانتظار قليلاً'
        : response.status === 404
        ? 'البيانات غير موجودة'
        : 'حدث خطأ في الاتصال بالخدمة');

    throw new ApiError(errorMessage, response.status, json?.errors || null);
  }

  if (!json) {
    throw new ApiError('استجابة غير متوقعة من الخادم', response.status);
  }

  return json;
}

export const apiClient = {
  get<T>(endpoint: string, options?: RequestOptions) {
    return apiRequest<T>(endpoint, { ...options, method: 'GET' });
  },

  post<T>(endpoint: string, body?: unknown, options?: RequestOptions) {
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  },

  put<T>(endpoint: string, body?: unknown, options?: RequestOptions) {
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  },

  delete<T>(endpoint: string, options?: RequestOptions) {
    return apiRequest<T>(endpoint, { ...options, method: 'DELETE' });
  },
};

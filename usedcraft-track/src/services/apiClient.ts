import { getSecureItem } from '@/security/secureStorage';
import { rateLimitCheck } from '@/security/inputGuard';

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || 'https://api.usedcraft.local/v1';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.status = status;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!rateLimitCheck(`api:${path}`, 30, 60_000)) {
    throw new ApiError('Too many requests. Please wait a moment.', 429);
  }

  const token = await getSecureItem('auth_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new ApiError(text || 'Request failed', res.status);
  }

  return (await res.json()) as T;
}

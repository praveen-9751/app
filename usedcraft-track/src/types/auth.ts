export type UserRole = 'customer' | 'agent' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  isVerified: boolean;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  pendingPhone: string | null;
  isLoading: boolean;
  setPendingPhone: (phone: string | null) => void;
  loginWithEmail: (email: string, password: string, role: UserRole) => Promise<void>;
  verifyPhoneOtp: (phone: string, code: string, role: UserRole) => Promise<void>;
  recoverAdminRole: (email: string, recoveryKey: string) => Promise<void>;
  logout: () => void;
}

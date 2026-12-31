import { create } from 'zustand';
import { AuthState, UserRole } from '@/types/auth';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  pendingPhone: null,
  isLoading: false,

  setPendingPhone: (phone) => set({ pendingPhone: phone }),

  loginWithEmail: async (email, _password, role: UserRole) => {
    set({ isLoading: true });
    try {
      // Replace with real API / Supabase Auth call
      await new Promise((r) => setTimeout(r, 400));
      set({
        user: {
          id: 'usr-email-1',
          name: email.split('@')[0] || 'User',
          email,
          role,
          isVerified: true,
        },
        token: 'jwt-session-token',
        isLoading: false,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  verifyPhoneOtp: async (phone, code, role: UserRole) => {
    set({ isLoading: true });
    try {
      if (code.trim().length !== 6) {
        throw new Error('Enter a valid 6-digit OTP');
      }
      // Replace with real OTP verification API call
      await new Promise((r) => setTimeout(r, 400));
      set({
        user: {
          id: 'usr-phone-1',
          name: 'Verified User',
          phone,
          role,
          isVerified: true,
        },
        token: 'jwt-otp-token',
        pendingPhone: null,
        isLoading: false,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  recoverAdminRole: async (email, recoveryKey) => {
    set({ isLoading: true });
    try {
      if (!email.includes('@') || recoveryKey.trim().length < 6) {
        throw new Error('Valid admin email and recovery key required');
      }
      // Replace with real admin recovery endpoint
      await new Promise((r) => setTimeout(r, 400));
      set({
        user: {
          id: 'usr-admin-1',
          name: 'Admin',
          email,
          role: 'admin',
          isVerified: true,
        },
        token: 'jwt-admin-recovery-token',
        isLoading: false,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => set({ user: null, token: null, pendingPhone: null }),
}));

'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authApi } from './auth.api';
import { useAuthStore } from '@/store/authStore';
import { getErrorMessage } from '@/utils/errorMessage';

/**
 * Handles login: authenticates, stores JWT + user, redirects.
 */
export const useLogin = () => {
  const setSession = useAuthStore((s) => s.setSession);
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ token, user }, _vars, _ctx) => {
      setSession(token, user);
      toast.success(`Welcome back, ${user.fullName.split(' ')[0]}!`);
      router.replace('/dashboard');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
};

export const useLogout = () => {
  const clearSession = useAuthStore((s) => s.clearSession);
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      clearSession();
      queryClient.clear();
      router.replace('/login');
    },
  });
};

export const useChangePassword = () =>
  useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => toast.success('Password changed successfully'),
    onError: (error) => toast.error(getErrorMessage(error)),
  });

/**
 * Keeps the persisted user profile fresh against the server. Also used by
 * ProtectedRoute to confirm the session is still valid.
 */
export const useCurrentUser = () => {
  const setUser = useAuthStore((s) => s.setUser);

  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const user = await authApi.getMe();
      setUser(user);
      return user;
    },
    retry: false,
    staleTime: 60 * 1000,
  });
};

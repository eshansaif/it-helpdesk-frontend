'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useCurrentUser } from '@/features/auth/useAuth';
import FullPageSpinner from '@/components/ui/FullPageSpinner';

/**
 * Wraps the dashboard route group. The edge middleware already guarantees a
 * token cookie exists for any request reaching here; this component
 * additionally verifies the token is *valid* by fetching the current user,
 * and hydrates the auth store so role-based UI can render correctly.
 */
export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { data: user, isLoading, isError } = useCurrentUser();
  const storedUser = useAuthStore((s) => s.user);

  useEffect(() => {
    if (isError) {
      router.replace('/login');
    }
  }, [isError, router]);

  if (isLoading && !storedUser) {
    return <FullPageSpinner label="Loading your workspace..." />;
  }

  if (isError) {
    return <FullPageSpinner label="Redirecting to login..." />;
  }

  return children;
}

'use client';

import { useAuthStore } from '@/store/authStore';
import { LockClosedIcon } from '@heroicons/react/24/outline';

/**
 * Restricts rendering of its children to specific roles.
 * Usage: <RoleGuard roles={[ROLES.ADMIN]}>...</RoleGuard>
 */
export default function RoleGuard({ roles, children, fallback }) {
  const user = useAuthStore((s) => s.user);

  if (!user || !roles.includes(user.role)) {
    if (fallback === null) return null;
    return (
      fallback || (
        <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-16 text-center shadow-card">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
            <LockClosedIcon className="h-6 w-6 text-red-500" />
          </div>
          <h3 className="mt-4 text-sm font-semibold text-gray-900">Access restricted</h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            You don&apos;t have permission to view this page. Contact an administrator if you
            believe this is a mistake.
          </p>
        </div>
      )
    );
  }

  return children;
}

'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Bars3Icon,
  ChevronDownIcon,
  ArrowRightOnRectangleIcon,
  UserCircleIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';
import { useAuthStore } from '@/store/authStore';
import { useLogout } from '@/features/auth/useAuth';
import Avatar from '@/components/ui/Avatar';
import StatusBadge from '@/components/ui/StatusBadge';

export default function Navbar({ onOpenMobileSidebar }) {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-4 border-b border-gray-200 bg-white/80 px-4 backdrop-blur sm:px-6">
      <button
        onClick={onOpenMobileSidebar}
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
      >
        <Bars3Icon className="h-5 w-5" />
      </button>

      <div className="flex-1" />

      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex items-center gap-2.5 rounded-lg p-1.5 pr-2.5 transition hover:bg-gray-100"
        >
          <Avatar name={user?.fullName} size="sm" />
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold leading-tight text-gray-800">{user?.fullName}</p>
            <p className="text-xs text-gray-400">{user?.role}</p>
          </div>
          <ChevronDownIcon className="hidden h-4 w-4 text-gray-400 sm:block" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-full mt-2 w-64 animate-scale-in rounded-xl border border-gray-100 bg-white p-2 shadow-popover">
            <div className="flex items-center gap-3 rounded-lg p-2.5">
              <Avatar name={user?.fullName} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-800">{user?.fullName}</p>
                <p className="truncate text-xs text-gray-400">{user?.email}</p>
              </div>
            </div>
            <div className="px-2.5 py-1.5">
              <StatusBadge value={user?.role} />
            </div>
            <div className="my-1 h-px bg-gray-100" />
            <Link
              href="/profile"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              <UserCircleIcon className="h-4 w-4" />
              My Profile
            </Link>
            <Link
              href="/settings"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              <Cog6ToothIcon className="h-4 w-4" />
              Settings
            </Link>
            <div className="my-1 h-px bg-gray-100" />
            <button
              onClick={() => logout.mutate()}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

'use client';

import { SunIcon, Bars3BottomLeftIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { useThemeStore } from '@/store/themeStore';
import { useAuthStore } from '@/store/authStore';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import Checkbox from '@/components/ui/Checkbox';

export default function SettingsPage() {
  const { theme, sidebarCollapsed, toggleSidebar } = useThemeStore();
  const user = useAuthStore((s) => s.user);

  return (
    <div>
      <PageHeader title="Settings" description="Manage your application preferences." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <SunIcon className="h-4 w-4 text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-900">Appearance</h3>
          </div>
          <p className="text-sm text-gray-500">
            This system is currently optimized for <span className="font-medium text-gray-700">Light Mode</span> to
            keep the interface clean and highly readable across all dashboards.
          </p>
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
            <div className="h-6 w-6 rounded-full border-2 border-brand-600 bg-white" />
            <span className="text-sm font-medium text-gray-700">Light theme active</span>
            <span className="ml-auto text-xs text-gray-400">{theme}</span>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center gap-2">
            <Bars3BottomLeftIcon className="h-4 w-4 text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-900">Layout</h3>
          </div>
          <Checkbox
            label="Remember sidebar collapsed state"
            checked={sidebarCollapsed}
            onChange={toggleSidebar}
          />
          <p className="mt-2 text-xs text-gray-400">
            Your preference is saved locally to this browser.
          </p>
        </Card>

        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <InformationCircleIcon className="h-4 w-4 text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-900">Account</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            <div>
              <p className="text-gray-400">Employee ID</p>
              <p className="mt-0.5 font-medium text-gray-800">{user?.employeeId}</p>
            </div>
            <div>
              <p className="text-gray-400">Role</p>
              <p className="mt-0.5 font-medium text-gray-800">{user?.role}</p>
            </div>
            <div>
              <p className="text-gray-400">Status</p>
              <p className="mt-0.5 font-medium text-gray-800">{user?.status}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

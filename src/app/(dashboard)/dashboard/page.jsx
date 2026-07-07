'use client';

import Link from 'next/link';
import {
  UsersIcon,
  ComputerDesktopIcon,
  CheckCircleIcon,
  WrenchScrewdriverIcon,
  TicketIcon,
  ClipboardDocumentCheckIcon,
} from '@heroicons/react/24/outline';
import { useAuthStore } from '@/store/authStore';
import { STAFF_ROLES } from '@/constants/roles';
import { useAdminDashboard, useEmployeeDashboard } from '@/features/dashboard/useDashboard';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import StatusBadge from '@/components/ui/StatusBadge';
import Spinner from '@/components/ui/Spinner';
import EmptyState from '@/components/ui/EmptyState';
import StatCard from '@/features/dashboard/StatCard';
import { formatDate } from '@/utils/formatters';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const isStaff = user && STAFF_ROLES.includes(user.role);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.fullName?.split(' ')[0] || ''}`}
        description={
          isStaff
            ? "Here's what's happening across the organization today."
            : "Here's a summary of your devices and support tickets."
        }
      />
      {isStaff ? <AdminDashboard /> : <EmployeeDashboard />}
    </div>
  );
}

function AdminDashboard() {
  const { data, isLoading } = useAdminDashboard();

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Employees" value={data?.totalEmployees ?? 0} icon={UsersIcon} color="brand" />
        <StatCard
          label="Total Devices"
          value={data?.totalDevices ?? 0}
          icon={ComputerDesktopIcon}
          color="blue"
        />
        <StatCard
          label="Available Devices"
          value={data?.availableDevices ?? 0}
          icon={CheckCircleIcon}
          color="green"
        />
        <StatCard
          label="Assigned Devices"
          value={data?.assignedDevices ?? 0}
          icon={ClipboardDocumentCheckIcon}
          color="brand"
        />
        <StatCard
          label="Under Maintenance"
          value={data?.maintenanceDevices ?? 0}
          icon={WrenchScrewdriverIcon}
          color="amber"
        />
        <StatCard label="Open Tickets" value={data?.tickets?.open ?? 0} icon={TicketIcon} color="red" />
      </div>

      <Card padding={false}>
        <div className="border-b border-gray-100 px-5 py-4">
          <h3 className="text-sm font-semibold text-gray-900">Ticket Overview</h3>
        </div>
        <div className="grid grid-cols-2 divide-x divide-gray-100 sm:grid-cols-4">
          {[
            { label: 'Open', value: data?.tickets?.open, status: 'Open' },
            { label: 'In Progress', value: data?.tickets?.inProgress, status: 'In Progress' },
            { label: 'Resolved', value: data?.tickets?.resolved, status: 'Resolved' },
            { label: 'Closed', value: data?.tickets?.closed, status: 'Closed' },
          ].map((item) => (
            <div key={item.label} className="p-5 text-center">
              <p className="text-2xl font-bold text-gray-900">{item.value ?? 0}</p>
              <div className="mt-2 flex justify-center">
                <StatusBadge value={item.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function EmployeeDashboard() {
  const { data, isLoading } = useEmployeeDashboard();

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  const summary = data?.ticketSummary || {};

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="My Devices" value={data?.myDevices?.length ?? 0} icon={ComputerDesktopIcon} color="brand" />
        <StatCard label="Open" value={summary.open ?? 0} icon={TicketIcon} color="blue" />
        <StatCard label="In Progress" value={summary.inProgress ?? 0} icon={WrenchScrewdriverIcon} color="amber" />
        <StatCard label="Resolved" value={summary.resolved ?? 0} icon={CheckCircleIcon} color="green" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card padding={false}>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h3 className="text-sm font-semibold text-gray-900">My Devices</h3>
            <Link href="/devices" className="text-xs font-medium text-brand-600 hover:text-brand-700">
              View all
            </Link>
          </div>
          {!data?.myDevices?.length ? (
            <EmptyState title="No devices assigned" description="You currently have no assigned devices." />
          ) : (
            <ul className="divide-y divide-gray-100">
              {data.myDevices.slice(0, 5).map((a) => (
                <li key={a._id} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {a.device?.brand} {a.device?.model}
                    </p>
                    <p className="text-xs text-gray-400">{a.device?.assetId}</p>
                  </div>
                  <StatusBadge value={a.device?.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card padding={false}>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h3 className="text-sm font-semibold text-gray-900">Recent Tickets</h3>
            <Link href="/tickets" className="text-xs font-medium text-brand-600 hover:text-brand-700">
              View all
            </Link>
          </div>
          {!data?.myTickets?.length ? (
            <EmptyState title="No tickets yet" description="Raise a ticket if you need IT support." />
          ) : (
            <ul className="divide-y divide-gray-100">
              {data.myTickets.slice(0, 5).map((t) => (
                <li key={t._id}>
                  <Link
                    href={`/tickets/${t._id}`}
                    className="flex items-center justify-between px-5 py-3 hover:bg-gray-50"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-800">{t.subject}</p>
                      <p className="text-xs text-gray-400">
                        {t.ticketNumber} · {formatDate(t.createdAt)}
                      </p>
                    </div>
                    <StatusBadge value={t.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

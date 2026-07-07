'use client';

import { Suspense, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  EyeIcon,
  ArrowRightCircleIcon,
} from '@heroicons/react/24/outline';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import SearchBar from '@/components/ui/SearchBar';
import FilterBar from '@/components/ui/FilterBar';
import Table from '@/components/ui/Table';
import Pagination from '@/components/ui/Pagination';
import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import RoleGuard from '@/components/layout/RoleGuard';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useQueryParams } from '@/hooks/useQueryParams';
import { useDevicesList, useDeleteDevice } from '@/features/devices/useDevices';
import DeviceFormModal from '@/features/devices/DeviceFormModal';
import { useAuthStore } from '@/store/authStore';
import { STAFF_ROLES } from '@/constants/roles';
import { DEVICE_TYPES_LIST, DEVICE_STATUS_LIST } from '@/constants/enums';
import { formatDate } from '@/utils/formatters';

export default function DevicesPage() {
  return (
    <Suspense fallback={null}>
      <DevicesPageContent />
    </Suspense>
  );
}

function DevicesPageContent() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isStaff = user && STAFF_ROLES.includes(user.role);
  const [params, setParams] = useQueryParams({ page: '1', limit: '10' });
  const formModal = useDisclosure();
  const deleteDialog = useDisclosure();
  const deleteDevice = useDeleteDevice();
  const [sort, setSort] = useState({ sortBy: 'createdAt', sortDir: 'desc' });

  const { data, isLoading, isFetching } = useDevicesList({
    page: params.page,
    limit: params.limit,
    search: params.search,
    deviceType: params.deviceType,
    status: params.status,
    sort: params.sort,
  });

  const handleSortChange = (key) => {
    const nextDir = sort.sortBy === key && sort.sortDir === 'asc' ? 'desc' : 'asc';
    setSort({ sortBy: key, sortDir: nextDir });
    setParams({ sort: `${nextDir === 'desc' ? '-' : ''}${key}`, page: '1' });
  };

  const columns = [
    {
      key: 'assetId',
      header: 'Asset ID',
      sortable: true,
      render: (r) => <span className="font-medium text-gray-800">{r.assetId}</span>,
    },
    { key: 'deviceType', header: 'Type' },
    {
      key: 'brand',
      header: 'Brand / Model',
      render: (r) => (
        <span>
          {r.brand} {r.model}
        </span>
      ),
    },
    { key: 'location', header: 'Location', render: (r) => r.location || '—' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge value={r.status} /> },
    {
      key: 'warrantyExpiry',
      header: 'Warranty Expiry',
      sortable: true,
      render: (r) => formatDate(r.warrantyExpiry),
    },
    {
      key: 'actions',
      header: '',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => router.push(`/devices/${row._id}`)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            title="View"
          >
            <EyeIcon className="h-4 w-4" />
          </button>
          {isStaff && (
            <>
              {row.status === 'Available' && (
                <button
                  onClick={() => router.push(`/devices/assign?deviceId=${row._id}`)}
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-brand-600"
                  title="Assign"
                >
                  <ArrowRightCircleIcon className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={() => formModal.open(row)}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-brand-600"
                title="Edit"
              >
                <PencilSquareIcon className="h-4 w-4" />
              </button>
            </>
          )}
          {user?.role === 'Admin' && (
            <button
              onClick={() => deleteDialog.open(row)}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
              title="Delete"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <RoleGuard roles={['Admin', 'IT Support', 'Employee']}>
      <div>
        <PageHeader
          title="Devices"
          description="All IT assets across the organization."
          actions={
            isStaff && (
              <Button icon={PlusIcon} onClick={() => formModal.open(null)}>
                Add Device
              </Button>
            )
          }
        />

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            value={params.search}
            onSearch={(v) => setParams({ search: v, page: '1' })}
            placeholder="Search by asset ID, brand, model, serial..."
          />
          <FilterBar
            filters={[
              { key: 'deviceType', placeholder: 'All Types', options: DEVICE_TYPES_LIST },
              { key: 'status', placeholder: 'All Status', options: DEVICE_STATUS_LIST },
            ]}
            values={{ deviceType: params.deviceType, status: params.status }}
            onChange={(key, value) => setParams({ [key]: value, page: '1' })}
            onClear={() => setParams({ deviceType: '', status: '', search: '' })}
          />
        </div>

        <Table
          columns={columns}
          data={data?.devices || []}
          loading={isLoading || isFetching}
          sort={sort}
          onSortChange={handleSortChange}
          onRowClick={(row) => router.push(`/devices/${row._id}`)}
          emptyTitle="No devices found"
          emptyDescription="Try adjusting your search or filters, or add a new device."
        />

        <div className="mt-2">
          <Pagination
            pagination={data?.pagination}
            onPageChange={(page) => setParams({ page: String(page) })}
          />
        </div>

        <DeviceFormModal open={formModal.isOpen} onClose={formModal.close} device={formModal.payload} />

        <ConfirmDialog
          open={deleteDialog.isOpen}
          onClose={deleteDialog.close}
          title="Delete this device?"
          description={`This will permanently remove ${deleteDialog.payload?.assetId || 'this device'} from the system.`}
          confirmLabel="Delete"
          loading={deleteDevice.isPending}
          onConfirm={() =>
            deleteDevice.mutate(deleteDialog.payload._id, { onSuccess: deleteDialog.close })
          }
        />
      </div>
    </RoleGuard>
  );
}

'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { PlusIcon, ArrowUturnLeftIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import FilterBar from '@/components/ui/FilterBar';
import Table from '@/components/ui/Table';
import Pagination from '@/components/ui/Pagination';
import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import RoleGuard from '@/components/layout/RoleGuard';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useQueryParams } from '@/hooks/useQueryParams';
import { useAssignmentsList, useReturnDevice } from '@/features/deviceAssignments/useDeviceAssignments';
import { STAFF_ROLES } from '@/constants/roles';
import { ASSIGNMENT_STATUS_LIST } from '@/constants/enums';
import { formatDateTime } from '@/utils/formatters';

export default function AssignmentsPage() {
  return (
    <RoleGuard roles={STAFF_ROLES}>
      <Suspense fallback={null}>
        <AssignmentsContent />
      </Suspense>
    </RoleGuard>
  );
}

function AssignmentsContent() {
  const router = useRouter();
  const [params, setParams] = useQueryParams({ page: '1', limit: '10' });
  const returnDialog = useDisclosure();
  const returnDevice = useReturnDevice();

  const { data, isLoading, isFetching } = useAssignmentsList({
    page: params.page,
    limit: params.limit,
    status: params.status,
  });

  const columns = [
    {
      key: 'device',
      header: 'Device',
      render: (a) => (
        <Link href={`/devices/${a.device?._id}`} className="font-medium text-gray-800 hover:text-brand-600">
          {a.device?.assetId} — {a.device?.brand} {a.device?.model}
        </Link>
      ),
    },
    {
      key: 'employee',
      header: 'Employee',
      render: (a) => (
        <Link href={`/employees/${a.employee?._id}`} className="hover:text-brand-600">
          {a.employee?.fullName}
        </Link>
      ),
    },
    { key: 'assignedBy', header: 'Assigned By', render: (a) => a.assignedBy?.fullName || '—' },
    { key: 'assignedDate', header: 'Assigned On', render: (a) => formatDateTime(a.assignedDate) },
    { key: 'returnedDate', header: 'Returned On', render: (a) => formatDateTime(a.returnedDate) },
    { key: 'status', header: 'Status', render: (a) => <StatusBadge value={a.status} /> },
    {
      key: 'actions',
      header: '',
      cellClassName: 'text-right',
      render: (row) =>
        row.status === 'Assigned' ? (
          <div className="flex justify-end">
            <Button size="sm" variant="secondary" icon={ArrowUturnLeftIcon} onClick={() => returnDialog.open(row)}>
              Return
            </Button>
          </div>
        ) : null,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Assignment History"
        description="Full audit trail of every device assignment and return."
        actions={
          <Button icon={PlusIcon} onClick={() => router.push('/devices/assign')}>
            Assign Device
          </Button>
        }
      />

      <div className="mb-4">
        <FilterBar
          filters={[{ key: 'status', placeholder: 'All Status', options: ASSIGNMENT_STATUS_LIST }]}
          values={{ status: params.status }}
          onChange={(key, value) => setParams({ [key]: value, page: '1' })}
          onClear={() => setParams({ status: '' })}
        />
      </div>

      <Table
        columns={columns}
        data={data?.assignments || []}
        loading={isLoading || isFetching}
        emptyTitle="No assignment records"
        emptyDescription="Devices that have been assigned will show up here."
      />

      <div className="mt-2">
        <Pagination pagination={data?.pagination} onPageChange={(page) => setParams({ page: String(page) })} />
      </div>

      <ConfirmDialog
        open={returnDialog.isOpen}
        onClose={returnDialog.close}
        title="Mark device as returned?"
        description={`This will mark the device as returned by ${returnDialog.payload?.employee?.fullName || 'the employee'}.`}
        confirmLabel="Confirm Return"
        loading={returnDevice.isPending}
        onConfirm={() =>
          returnDevice.mutate(
            { id: returnDialog.payload._id, remarks: '' },
            { onSuccess: returnDialog.close }
          )
        }
      />
    </div>
  );
}

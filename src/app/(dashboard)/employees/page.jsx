'use client';

import { useRouter } from 'next/navigation';
import { useState, Suspense } from 'react';
import { PlusIcon, PencilSquareIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import SearchBar from '@/components/ui/SearchBar';
import FilterBar from '@/components/ui/FilterBar';
import Table from '@/components/ui/Table';
import Pagination from '@/components/ui/Pagination';
import StatusBadge from '@/components/ui/StatusBadge';
import Avatar from '@/components/ui/Avatar';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import RoleGuard from '@/components/layout/RoleGuard';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useQueryParams } from '@/hooks/useQueryParams';
import { useEmployeesList, useDeleteEmployee } from '@/features/employees/useEmployees';
import EmployeeFormModal from '@/features/employees/EmployeeFormModal';
import { ROLES, ROLES_LIST } from '@/constants/roles';
import { EMPLOYEE_STATUS_LIST } from '@/constants/enums';
import { formatDate } from '@/utils/formatters';

export default function EmployeesPage() {
  return (
    <RoleGuard roles={[ROLES.ADMIN]}>
      <Suspense fallback={null}>
        <EmployeesPageContent />
      </Suspense>
    </RoleGuard>
  );
}

function EmployeesPageContent() {
  const router = useRouter();
  const [params, setParams] = useQueryParams({ page: '1', limit: '10', sort: '-createdAt' });
  const formModal = useDisclosure();
  const deleteDialog = useDisclosure();
  const deleteEmployee = useDeleteEmployee();
  const [sort, setSort] = useState({ sortBy: 'createdAt', sortDir: 'desc' });

  const queryParams = {
    page: params.page,
    limit: params.limit,
    search: params.search,
    status: params.status,
    role: params.role,
    sort: params.sort,
  };

  const { data, isLoading, isFetching } = useEmployeesList(queryParams);

  const handleSortChange = (key) => {
    const nextDir = sort.sortBy === key && sort.sortDir === 'asc' ? 'desc' : 'asc';
    setSort({ sortBy: key, sortDir: nextDir });
    setParams({ sort: `${nextDir === 'desc' ? '-' : ''}${key}`, page: '1' });
  };

  const columns = [
    {
      key: 'fullName',
      header: 'Employee',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.fullName} size="sm" />
          <div>
            <p className="font-medium text-gray-800">{row.fullName}</p>
            <p className="text-xs text-gray-400">{row.employeeId}</p>
          </div>
        </div>
      ),
    },
    { key: 'email', header: 'Email' },
    { key: 'department', header: 'Department', render: (r) => r.department || '—' },
    { key: 'role', header: 'Role', render: (r) => <StatusBadge value={r.role} /> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge value={r.status} /> },
    {
      key: 'joiningDate',
      header: 'Joined',
      sortable: true,
      render: (r) => formatDate(r.joiningDate),
    },
    {
      key: 'actions',
      header: '',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => router.push(`/employees/${row._id}`)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            title="View"
          >
            <EyeIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => formModal.open(row)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-brand-600"
            title="Edit"
          >
            <PencilSquareIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => deleteDialog.open(row)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
            title="Delete"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Employees"
        description="Manage employee records, roles and status."
        actions={
          <Button icon={PlusIcon} onClick={() => formModal.open(null)}>
            Add Employee
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={params.search}
          onSearch={(v) => setParams({ search: v, page: '1' })}
          placeholder="Search by name, email, or ID..."
        />
        <FilterBar
          filters={[
            { key: 'role', placeholder: 'All Roles', options: ROLES_LIST },
            { key: 'status', placeholder: 'All Status', options: EMPLOYEE_STATUS_LIST },
          ]}
          values={{ role: params.role, status: params.status }}
          onChange={(key, value) => setParams({ [key]: value, page: '1' })}
          onClear={() => setParams({ role: '', status: '', search: '' })}
        />
      </div>

      <Table
        columns={columns}
        data={data?.users || []}
        loading={isLoading || isFetching}
        sort={sort}
        onSortChange={handleSortChange}
        onRowClick={(row) => router.push(`/employees/${row._id}`)}
        emptyTitle="No employees found"
        emptyDescription="Try adjusting your search or filters, or add a new employee."
      />

      <div className="mt-2">
        <Pagination
          pagination={data?.pagination}
          onPageChange={(page) => setParams({ page: String(page) })}
        />
      </div>

      <EmployeeFormModal open={formModal.isOpen} onClose={formModal.close} employee={formModal.payload} />

      <ConfirmDialog
        open={deleteDialog.isOpen}
        onClose={deleteDialog.close}
        title="Delete this employee?"
        description={`This will permanently remove ${deleteDialog.payload?.fullName || 'this employee'} from the system. This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteEmployee.isPending}
        onConfirm={() =>
          deleteEmployee.mutate(deleteDialog.payload._id, { onSuccess: deleteDialog.close })
        }
      />
    </div>
  );
}

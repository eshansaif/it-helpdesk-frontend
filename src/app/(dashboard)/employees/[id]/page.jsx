'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  BriefcaseIcon,
  CalendarIcon,
  PencilSquareIcon,
} from '@heroicons/react/24/outline';
import { useEmployee } from '@/features/employees/useEmployees';
import { useAssignmentsList } from '@/features/deviceAssignments/useDeviceAssignments';
import { useTicketsList } from '@/features/tickets/useTickets';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import StatusBadge from '@/components/ui/StatusBadge';
import Spinner from '@/components/ui/Spinner';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import RoleGuard from '@/components/layout/RoleGuard';
import { useDisclosure } from '@/hooks/useDisclosure';
import EmployeeFormModal from '@/features/employees/EmployeeFormModal';
import { ROLES } from '@/constants/roles';
import { formatDate } from '@/utils/formatters';

export default function EmployeeDetailsPage({ params }) {
  const { id } = use(params);

  return (
    <RoleGuard roles={[ROLES.ADMIN]}>
      <EmployeeDetailsContent id={id} />
    </RoleGuard>
  );
}

function EmployeeDetailsContent({ id }) {
  const { data: employee, isLoading } = useEmployee(id);
  const { data: assignments } = useAssignmentsList({ employee: id, limit: 50 });
  // The tickets list endpoint doesn't support filtering by `raisedBy` for
  // staff (only status/category/priority/assignedTo), so we fetch a page and
  // filter client-side for this employee's own tickets.
  const { data: allTickets } = useTicketsList({ limit: 100, sort: '-createdAt' });
  const tickets = allTickets?.tickets?.filter((t) => (t.raisedBy?._id || t.raisedBy) === id) || [];
  const editModal = useDisclosure();

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!employee) {
    return <EmptyState title="Employee not found" />;
  }

  return (
    <div>
      <PageHeader
        breadcrumb={<Breadcrumb items={[{ label: 'Employees', href: '/employees' }, { label: employee.fullName }]} />}
        title={employee.fullName}
        description={employee.designation || employee.employeeId}
        actions={
          <Button icon={PencilSquareIcon} variant="secondary" onClick={() => editModal.open(employee)}>
            Edit
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <Avatar name={employee.fullName} size="lg" />
            <h3 className="mt-4 text-base font-semibold text-gray-900">{employee.fullName}</h3>
            <p className="text-sm text-gray-400">{employee.employeeId}</p>
            <div className="mt-3 flex gap-2">
              <StatusBadge value={employee.role} />
              <StatusBadge value={employee.status} />
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-gray-100 pt-5 text-sm">
            <div className="flex items-center gap-3 text-gray-600">
              <EnvelopeIcon className="h-4 w-4 shrink-0 text-gray-400" />
              {employee.email}
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <PhoneIcon className="h-4 w-4 shrink-0 text-gray-400" />
              {employee.phone || '—'}
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <BuildingOfficeIcon className="h-4 w-4 shrink-0 text-gray-400" />
              {employee.department || '—'}
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <BriefcaseIcon className="h-4 w-4 shrink-0 text-gray-400" />
              {employee.designation || '—'}
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <CalendarIcon className="h-4 w-4 shrink-0 text-gray-400" />
              Joined {formatDate(employee.joiningDate)}
            </div>
          </div>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card padding={false}>
            <div className="border-b border-gray-100 px-5 py-4">
              <h3 className="text-sm font-semibold text-gray-900">Assigned Devices</h3>
            </div>
            {!assignments?.assignments?.length ? (
              <EmptyState title="No devices assigned" />
            ) : (
              <ul className="divide-y divide-gray-100">
                {assignments.assignments.map((a) => (
                  <li key={a._id} className="flex items-center justify-between px-5 py-3.5">
                    <div>
                      <Link href={`/devices/${a.device?._id}`} className="text-sm font-medium text-gray-800 hover:text-brand-600">
                        {a.device?.brand} {a.device?.model}
                      </Link>
                      <p className="text-xs text-gray-400">
                        {a.device?.assetId} · Assigned {formatDate(a.assignedDate)}
                      </p>
                    </div>
                    <StatusBadge value={a.status} />
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card padding={false}>
            <div className="border-b border-gray-100 px-5 py-4">
              <h3 className="text-sm font-semibold text-gray-900">Support Tickets</h3>
            </div>
            {!tickets.length ? (
              <EmptyState title="No tickets raised" />
            ) : (
              <ul className="divide-y divide-gray-100">
                {tickets.map((t) => (
                  <li key={t._id}>
                    <Link href={`/tickets/${t._id}`} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50">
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

      <EmployeeFormModal open={editModal.isOpen} onClose={editModal.close} employee={editModal.payload} />
    </div>
  );
}

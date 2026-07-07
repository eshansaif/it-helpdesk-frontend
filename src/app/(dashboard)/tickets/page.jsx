'use client';

import { Suspense, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PlusIcon, PaperClipIcon } from '@heroicons/react/24/outline';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import SearchBar from '@/components/ui/SearchBar';
import FilterBar from '@/components/ui/FilterBar';
import Table from '@/components/ui/Table';
import Pagination from '@/components/ui/Pagination';
import StatusBadge from '@/components/ui/StatusBadge';
import RoleGuard from '@/components/layout/RoleGuard';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useQueryParams } from '@/hooks/useQueryParams';
import { useTicketsList } from '@/features/tickets/useTickets';
import CreateTicketModal from '@/features/tickets/CreateTicketModal';
import { useAuthStore } from '@/store/authStore';
import { STAFF_ROLES } from '@/constants/roles';
import { TICKET_CATEGORY_LIST, TICKET_PRIORITY_LIST, TICKET_STATUS_LIST } from '@/constants/enums';
import { formatDate } from '@/utils/formatters';

export default function TicketsPage() {
  return (
    <RoleGuard roles={['Admin', 'IT Support', 'Employee']}>
      <Suspense fallback={null}>
        <TicketsPageContent />
      </Suspense>
    </RoleGuard>
  );
}

function TicketsPageContent() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isStaff = user && STAFF_ROLES.includes(user.role);
  const [params, setParams] = useQueryParams({ page: '1', limit: '10', sort: '-createdAt' });
  const createModal = useDisclosure();
  const [sort, setSort] = useState({ sortBy: 'createdAt', sortDir: 'desc' });

  const { data, isLoading, isFetching } = useTicketsList({
    page: params.page,
    limit: params.limit,
    search: params.search,
    status: params.status,
    category: params.category,
    priority: params.priority,
    sort: params.sort,
  });

  const handleSortChange = (key) => {
    const nextDir = sort.sortBy === key && sort.sortDir === 'asc' ? 'desc' : 'asc';
    setSort({ sortBy: key, sortDir: nextDir });
    setParams({ sort: `${nextDir === 'desc' ? '-' : ''}${key}`, page: '1' });
  };

  const columns = [
    {
      key: 'ticketNumber',
      header: 'Ticket',
      render: (t) => (
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-800">{t.ticketNumber}</span>
          {t.attachment && <PaperClipIcon className="h-3.5 w-3.5 text-gray-400" />}
        </div>
      ),
    },
    { key: 'subject', header: 'Subject', cellClassName: 'max-w-xs truncate' },
    { key: 'category', header: 'Category' },
    { key: 'priority', header: 'Priority', render: (t) => <StatusBadge value={t.priority} /> },
    ...(isStaff
      ? [{ key: 'raisedBy', header: 'Raised By', render: (t) => t.raisedBy?.fullName || '—' }]
      : []),
    { key: 'assignedTo', header: 'Assigned To', render: (t) => t.assignedTo?.fullName || '—' },
    { key: 'status', header: 'Status', render: (t) => <StatusBadge value={t.status} /> },
    {
      key: 'createdAt',
      header: 'Raised On',
      sortable: true,
      render: (t) => formatDate(t.createdAt),
    },
  ];

  return (
    <div>
      <PageHeader
        title={isStaff ? 'All Tickets' : 'My Tickets'}
        description={
          isStaff
            ? 'Every support ticket raised across the organization.'
            : 'Track your support requests and their status.'
        }
        actions={
          <Button icon={PlusIcon} onClick={createModal.open}>
            Raise Ticket
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={params.search}
          onSearch={(v) => setParams({ search: v, page: '1' })}
          placeholder="Search by subject or ticket number..."
        />
        <FilterBar
          filters={[
            { key: 'status', placeholder: 'All Status', options: TICKET_STATUS_LIST },
            { key: 'category', placeholder: 'All Categories', options: TICKET_CATEGORY_LIST },
            { key: 'priority', placeholder: 'All Priorities', options: TICKET_PRIORITY_LIST },
          ]}
          values={{ status: params.status, category: params.category, priority: params.priority }}
          onChange={(key, value) => setParams({ [key]: value, page: '1' })}
          onClear={() => setParams({ status: '', category: '', priority: '', search: '' })}
        />
      </div>

      <Table
        columns={columns}
        data={data?.tickets || []}
        loading={isLoading || isFetching}
        sort={sort}
        onSortChange={handleSortChange}
        onRowClick={(row) => router.push(`/tickets/${row._id}`)}
        emptyTitle="No tickets found"
        emptyDescription="Try adjusting your search or filters, or raise a new ticket."
      />

      <div className="mt-2">
        <Pagination pagination={data?.pagination} onPageChange={(page) => setParams({ page: String(page) })} />
      </div>

      <CreateTicketModal open={createModal.isOpen} onClose={createModal.close} />
    </div>
  );
}

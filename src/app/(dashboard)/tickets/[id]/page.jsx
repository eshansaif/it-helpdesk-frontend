'use client';

import { use, useState } from 'react';
import {
  PaperClipIcon,
  UserCircleIcon,
  TagIcon,
  CalendarIcon,
  PencilSquareIcon,
} from '@heroicons/react/24/outline';
import { useTicket, useChangeTicketStatus, useAssignTicket, useUpdateTicket } from '@/features/tickets/useTickets';
import { useEmployeesList } from '@/features/employees/useEmployees';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Card from '@/components/ui/Card';
import StatusBadge from '@/components/ui/StatusBadge';
import Spinner from '@/components/ui/Spinner';
import EmptyState from '@/components/ui/EmptyState';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Textarea from '@/components/ui/Textarea';
import CommentThread from '@/features/tickets/CommentThread';
import { useAuthStore } from '@/store/authStore';
import { ROLES, STAFF_ROLES } from '@/constants/roles';
import { TICKET_STATUS_LIST } from '@/constants/enums';
import { formatDateTime } from '@/utils/formatters';

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1').replace('/api/v1', '');

export default function TicketDetailsPage({ params }) {
  const { id } = use(params);
  return <TicketDetailsContent id={id} />;
}

function TicketDetailsContent({ id }) {
  const user = useAuthStore((s) => s.user);
  const isStaff = user && STAFF_ROLES.includes(user.role);
  const isAdmin = user?.role === ROLES.ADMIN;

  const { data: ticket, isLoading } = useTicket(id);
  const changeStatus = useChangeTicketStatus();
  const assignTicket = useAssignTicket();
  const updateTicket = useUpdateTicket();

  // Only Admin can browse the employee directory (backend restricts GET
  // /users to Admin), so the "assign to" list is populated for Admins only.
  const { data: staffData } = useEmployeesList(
    isAdmin ? { limit: 100, sort: 'fullName' } : undefined
  );
  const staffOptions = (staffData?.users || [])
    .filter((u) => STAFF_ROLES.includes(u.role))
    .map((u) => ({ value: u._id, label: `${u.fullName} (${u.role})` }));

  const [editingDescription, setEditingDescription] = useState(false);
  const [description, setDescription] = useState('');

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!ticket) return <EmptyState title="Ticket not found" />;

  const isOwner = (ticket.raisedBy?._id || ticket.raisedBy) === user?._id;
  const canEditDescription = isOwner && ticket.status === 'Open';

  const startEditing = () => {
    setDescription(ticket.description);
    setEditingDescription(true);
  };

  const saveDescription = () => {
    updateTicket.mutate(
      { id: ticket._id, payload: { description } },
      { onSuccess: () => setEditingDescription(false) }
    );
  };

  return (
    <div>
      <PageHeader
        breadcrumb={<Breadcrumb items={[{ label: 'Tickets', href: '/tickets' }, { label: ticket.ticketNumber }]} />}
        title={ticket.subject}
        description={ticket.ticketNumber}
        actions={<StatusBadge value={ticket.priority} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900">Description</h3>
              {canEditDescription && !editingDescription && (
                <button
                  onClick={startEditing}
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
                >
                  <PencilSquareIcon className="h-3.5 w-3.5" /> Edit
                </button>
              )}
            </div>

            {editingDescription ? (
              <div className="mt-3 space-y-3">
                <Textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} />
                <div className="flex justify-end gap-2">
                  <Button variant="secondary" size="sm" onClick={() => setEditingDescription(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" loading={updateTicket.isPending} onClick={saveDescription}>
                    Save
                  </Button>
                </div>
              </div>
            ) : (
              <p className="mt-3 whitespace-pre-wrap text-sm text-gray-600">{ticket.description}</p>
            )}

            {ticket.attachment && (
              <a
                href={`${API_ORIGIN}${ticket.attachment}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
              >
                <PaperClipIcon className="h-4 w-4" />
                View Attachment
              </a>
            )}
          </Card>

          <Card>
            <CommentThread ticketId={ticket._id} />
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <Card>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Details</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-gray-600">
                <UserCircleIcon className="h-4 w-4 shrink-0 text-gray-400" />
                Raised by <span className="font-medium text-gray-800">{ticket.raisedBy?.fullName}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <TagIcon className="h-4 w-4 shrink-0 text-gray-400" />
                {ticket.category}
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <CalendarIcon className="h-4 w-4 shrink-0 text-gray-400" />
                Raised {formatDateTime(ticket.createdAt)}
              </div>
              {ticket.resolvedAt && (
                <div className="flex items-center gap-3 text-gray-600">
                  <CalendarIcon className="h-4 w-4 shrink-0 text-gray-400" />
                  Resolved {formatDateTime(ticket.resolvedAt)}
                </div>
              )}
              {ticket.closedAt && (
                <div className="flex items-center gap-3 text-gray-600">
                  <CalendarIcon className="h-4 w-4 shrink-0 text-gray-400" />
                  Closed {formatDateTime(ticket.closedAt)}
                </div>
              )}
            </dl>
          </Card>

          <Card>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Status</h3>
            <div className="mb-4">
              <StatusBadge value={ticket.status} />
            </div>
            {isStaff ? (
              <Select
                label="Update status"
                value={ticket.status}
                options={TICKET_STATUS_LIST}
                onChange={(e) => changeStatus.mutate({ id: ticket._id, status: e.target.value })}
                disabled={changeStatus.isPending}
              />
            ) : (
              <p className="text-xs text-gray-400">Only IT Support or Admin can update the status.</p>
            )}
          </Card>

          {isAdmin && (
            <Card>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">Assigned To</h3>
              <Select
                placeholder="Unassigned"
                value={ticket.assignedTo?._id || ''}
                options={staffOptions}
                onChange={(e) => assignTicket.mutate({ id: ticket._id, assignedTo: e.target.value })}
                disabled={assignTicket.isPending}
              />
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

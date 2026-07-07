'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import {
  PencilSquareIcon,
  ArrowRightCircleIcon,
  ArrowUturnLeftIcon,
  MapPinIcon,
  CalendarIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { useDevice } from '@/features/devices/useDevices';
import { useAssignmentsList, useReturnDevice } from '@/features/deviceAssignments/useDeviceAssignments';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Card from '@/components/ui/Card';
import StatusBadge from '@/components/ui/StatusBadge';
import Spinner from '@/components/ui/Spinner';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import ConfigurationCard from '@/features/devices/ConfigurationCard';
import DeviceFormModal from '@/features/devices/DeviceFormModal';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useAuthStore } from '@/store/authStore';
import { STAFF_ROLES } from '@/constants/roles';
import { formatDate, formatDateTime } from '@/utils/formatters';

export default function DeviceDetailsPage({ params }) {
  const { id } = use(params);
  return <DeviceDetailsContent id={id} />;
}

function DeviceDetailsContent({ id }) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isStaff = user && STAFF_ROLES.includes(user.role);

  const { data: device, isLoading } = useDevice(id);
  const { data: assignments } = useAssignmentsList({ device: id, limit: 50 });
  const editModal = useDisclosure();
  const returnDialog = useDisclosure();
  const returnDevice = useReturnDevice();

  const activeAssignment = assignments?.assignments?.find((a) => a.status === 'Assigned');

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!device) return <EmptyState title="Device not found" />;

  return (
    <div>
      <PageHeader
        breadcrumb={<Breadcrumb items={[{ label: 'Devices', href: '/devices' }, { label: device.assetId }]} />}
        title={`${device.brand || ''} ${device.model || ''}`.trim() || device.deviceType}
        description={device.assetId}
        actions={
          isStaff && (
            <div className="flex gap-2">
              {device.status === 'Available' && (
                <Button
                  variant="secondary"
                  icon={ArrowRightCircleIcon}
                  onClick={() => router.push(`/devices/assign?deviceId=${device._id}`)}
                >
                  Assign
                </Button>
              )}
              {device.status === 'Assigned' && activeAssignment && (
                <Button
                  variant="secondary"
                  icon={ArrowUturnLeftIcon}
                  onClick={() => returnDialog.open(activeAssignment)}
                >
                  Mark Returned
                </Button>
              )}
              <Button icon={PencilSquareIcon} onClick={() => editModal.open(device)}>
                Edit
              </Button>
            </div>
          )
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Overview</h3>
            <StatusBadge value={device.status} />
          </div>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex items-center gap-3 text-gray-600">
              <ShieldCheckIcon className="h-4 w-4 shrink-0 text-gray-400" />
              Type: <span className="font-medium text-gray-800">{device.deviceType}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <MapPinIcon className="h-4 w-4 shrink-0 text-gray-400" />
              {device.location || 'No location set'}
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <CalendarIcon className="h-4 w-4 shrink-0 text-gray-400" />
              Purchased {formatDate(device.purchaseDate)}
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <CalendarIcon className="h-4 w-4 shrink-0 text-gray-400" />
              Warranty until {formatDate(device.warrantyExpiry)}
            </div>
          </div>

          {device.serialNumber && (
            <div className="mt-4 rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
              Serial: <span className="font-mono text-gray-700">{device.serialNumber}</span>
            </div>
          )}

          {device.remarks && (
            <div className="mt-3 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-xs text-amber-800">
              {device.remarks}
            </div>
          )}
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <ConfigurationCard configuration={device.configuration} />

          <Card padding={false}>
            <div className="border-b border-gray-100 px-5 py-4">
              <h3 className="text-sm font-semibold text-gray-900">Assignment History</h3>
            </div>
            {!assignments?.assignments?.length ? (
              <EmptyState title="No assignment history" description="This device has never been assigned." />
            ) : (
              <ul className="divide-y divide-gray-100">
                {assignments.assignments.map((a) => (
                  <li key={a._id} className="flex items-start justify-between gap-4 px-5 py-3.5">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{a.employee?.fullName}</p>
                      <p className="text-xs text-gray-400">
                        Assigned {formatDateTime(a.assignedDate)} by {a.assignedBy?.fullName}
                      </p>
                      {a.returnedDate && (
                        <p className="text-xs text-gray-400">
                          Returned {formatDateTime(a.returnedDate)} to {a.returnedBy?.fullName}
                        </p>
                      )}
                      {a.remarks && (
                        <p className="mt-1 text-xs italic text-gray-500">&ldquo;{a.remarks}&rdquo;</p>
                      )}
                    </div>
                    <StatusBadge value={a.status} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      <DeviceFormModal open={editModal.isOpen} onClose={editModal.close} device={editModal.payload} />

      <ConfirmDialog
        open={returnDialog.isOpen}
        onClose={returnDialog.close}
        variant="warning"
        title="Mark device as returned?"
        description={`This will mark the device as returned by ${returnDialog.payload?.employee?.fullName || 'the employee'} and set its status back to Available.`}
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

import {
  HomeIcon,
  UsersIcon,
  ComputerDesktopIcon,
  ClipboardDocumentListIcon,
  TicketIcon,
} from '@heroicons/react/24/outline';
import { STAFF_ROLES, ROLES } from './roles';

/**
 * Central source of truth for sidebar navigation.
 * `roles: undefined` means visible to everyone authenticated.
 */
export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { label: 'Employees', href: '/employees', icon: UsersIcon, roles: [ROLES.ADMIN] },
  { label: 'Devices', href: '/devices', icon: ComputerDesktopIcon },
  {
    label: 'Assignments',
    href: '/assignments',
    icon: ClipboardDocumentListIcon,
    roles: STAFF_ROLES,
  },
  { label: 'Tickets', href: '/tickets', icon: TicketIcon },
];

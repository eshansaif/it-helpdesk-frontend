export const EMPLOYEE_STATUS = Object.freeze({
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  RESIGNED: 'Resigned',
});
export const EMPLOYEE_STATUS_LIST = Object.values(EMPLOYEE_STATUS);

export const DEVICE_TYPES_LIST = [
  'Laptop',
  'Desktop',
  'Monitor',
  'Printer',
  'Scanner',
  'UPS',
  'IP Phone',
  'Projector',
  'Biometric Device',
  'Router',
  'Switch',
  'Others',
];

export const DEVICE_STATUS = Object.freeze({
  AVAILABLE: 'Available',
  ASSIGNED: 'Assigned',
  MAINTENANCE: 'Maintenance',
  DAMAGED: 'Damaged',
  DISPOSED: 'Disposed',
});
export const DEVICE_STATUS_LIST = Object.values(DEVICE_STATUS);

export const ASSIGNMENT_STATUS = Object.freeze({
  ASSIGNED: 'Assigned',
  RETURNED: 'Returned',
});
export const ASSIGNMENT_STATUS_LIST = Object.values(ASSIGNMENT_STATUS);

export const TICKET_CATEGORY_LIST = [
  'Hardware',
  'Software',
  'Network',
  'Internet',
  'Printer',
  'Email',
  'Access Request',
  'Others',
];

export const TICKET_PRIORITY = Object.freeze({
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
});
export const TICKET_PRIORITY_LIST = Object.values(TICKET_PRIORITY);

export const TICKET_STATUS = Object.freeze({
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
});
export const TICKET_STATUS_LIST = Object.values(TICKET_STATUS);

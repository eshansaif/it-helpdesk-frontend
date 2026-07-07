export const ROLES = Object.freeze({
  ADMIN: 'Admin',
  IT_SUPPORT: 'IT Support',
  EMPLOYEE: 'Employee',
});

export const ROLES_LIST = Object.values(ROLES);

export const STAFF_ROLES = [ROLES.ADMIN, ROLES.IT_SUPPORT];

import { UserRole } from '@/types/auth';

export type Permission =
  | 'view_dashboard'
  | 'register_vehicle'
  | 'manage_parties'
  | 'create_transfer'
  | 'verify_docs'
  | 'manage_payments'
  | 'admin_panel'
  | 'view_reports';

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  customer: [
    'view_dashboard',
    'register_vehicle',
    'create_transfer',
    'manage_payments',
  ],
  agent: [
    'view_dashboard',
    'register_vehicle',
    'manage_parties',
    'create_transfer',
    'verify_docs',
    'view_reports',
  ],
  admin: [
    'view_dashboard',
    'register_vehicle',
    'manage_parties',
    'create_transfer',
    'verify_docs',
    'manage_payments',
    'admin_panel',
    'view_reports',
  ],
};

export function hasPermission(
  role: UserRole | undefined,
  permission: Permission
): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

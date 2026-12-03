export type AdminMembership = { is_active: boolean } | null | undefined;

export function hasAdminAccess(membership: AdminMembership): boolean {
  return membership?.is_active === true;
}

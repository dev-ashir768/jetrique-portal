'use client';

import {  UserRole } from '@/lib/constants';
import { useAuthStore } from '@/store/auth.store';

export const usePagePermission = (pathname: string) => {
  const { permissions, user } = useAuthStore();

  const currentMenu = permissions?.find(
    (menu) => pathname === menu.url || pathname.startsWith(`${menu.url}/`)
  );
  const isSuperAdminOrPSA =
    user?.role?.slug === UserRole.SUPER_ADMIN || user?.role?.slug === UserRole.PSA;

  return {
    canView: currentMenu ? '1' : '0',
    canCreate: currentMenu ? '1' : '0',
    canEdit: currentMenu ? '1' : '0',
    canDelete: currentMenu ? '1' : '0',
    isSuperAdminOrPSA,
  };
};
